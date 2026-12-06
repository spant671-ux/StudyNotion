const User = require("../models/User");
const OTP = require("../models/OTP");
const otpGenerator = require("otp-generator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const mailSender = require("../utils/mailSender");

//send OTP
exports.sendOTP = async (req, res) => {
  try {
    //fetch email from req.body
    const { email } = req.body;

    //check if user already exists
    const checkUserPresent = await User.findOne({ email });

    //if user already present
    if (checkUserPresent) {
      return res.status(401).json({
        success: false,
        message: "User already registered",
      });
    }

    //generate OTP
    var otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });
    console.log("OTP Generated: ", otp);

    //check unique OTP or not
    const result = await OTP.findOne({ otp: otp });

    while (result) {
      otp = otpGenerator(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
      });
      result = await OTP.findOne({ otp: otp });
    }

    const otpPayload = { email, otp };

    //create an entry in db
    const otpBody = await OTP.create(otpPayload);
    console.log(otpBody);

    //return response
    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//signup

exports.signUp = async (req, res) => {
  try {
    //data fetch from req.body
    const {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      accountType,
      contactNumber,
      otp,
    } = req.body;

    //validate
    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !confirmPassword ||
      !otp
    ) {
      return res.status(403).json({
        success: false,
        message: "All fields are required!",
      });
    }
    //match both passwords
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords don't match, Please try again!",
      });
    }
    //check user already exists or not
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({
        success: false,
        message: "User is already registered!",
      });
    }
    //find most recent otp stored for the user
    const recentOtp = await OTP.find({ email })
      .sort({ createdAt: -1 })
      .limit(1);
    console.log(recentOtp);
    //validate otp
    if (recentOtp.length == 0) {
      //OTP not found
      return res.status(400).json({
        success: false,
        message: "OTP not found!",
      });
    } else if (otp !== recentOtp.otp) {
      //Invalid OTP
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }
    //hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    //create entry in db
    const profileDetails = await Profile.create({
      gender: null,
      dateOfBirth: null,
      about: null,
      contactNumber: null,
    });
    const user = await User.create({
      firstName,
      lastName,
      email,
      contactNumber,
      password: hashedPassword,
      accountType,
      additionalDetails: profileDetails._id,
      image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
    });
    //return response
    return res.status(200).json({
        success: true,
        message: "User is registered successfully!".
        user
    });
  } catch (error) {
    return res.status(500).json({
        success: false,
        message: "User cannot be registered, Please try again!"
    });
  }
};

//login
exports.login = async(req, res) => {
    try{
      //get data from req.body
      const {email, password} = req.body;
      //validate data
      if(!email || !password){
        return res.status(403).json({
          success: false,
          message: "All fields are required"
        });
      } 
      //check if user exists
      const user = await User.findOne({email}).populate("additionalDetails");
      if(!user){
        return res.status(401).json({
          success: false,
          message: "User is not registered, Please sign up first!"
        });
      }
      //generate JWT after matching password
      if(await bcrypt.compare(password, user.password)){
        const payload = {
          email: user.email,
          id: user._id,
          role: user.role
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
          expiresIn: "2h"
        });
        user.token = token;
        user.password = password;

      //create cookie and send response
      const options = {
        expires: new Date(Date.now() + 3*24*600*60*1000),
        httpOnly: true 
      }

      res.cookie("token", token, options).status(200).json({
        success: true,
        token, 
        user,
        message: "User logged in successfully!"
      });
      }
      else{
        return res.status(401).json({
          success: false,
          message: "Password is incorrect"
        });
      }
    }
    catch(error){
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Login failed, Please try again!"
      });
    }
}

//change password
exports.changePassword = async (req, res) => {
  try {
    //get user data from req.user
    const userDetails = await User.findById(req.user.id);
    if (!userDetails) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    //get data from req.body
    //get old password, new password, confirm new password
    const { oldPassword, newPassword, confirmNewPassword } = req.body;

    //validation
    if (!oldPassword || !newPassword || !confirmNewPassword) {
      return res.status(403).json({
        success: false,
        message: "All fields are required!",
      });
    }

    //validate old password
    const isPasswordMatch = await bcrypt.compare(
      oldPassword,
      userDetails.password
    );
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Password is incorrect",
      });
    }

    //match new password and confirm new password
    if (newPassword !== confirmNewPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords don't match, Please try again!",
      });
    }

    //update password in db
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const updatedUserDetails = await User.findByIdAndUpdate(
      req.user.id,
      { password: hashedPassword },
      { new: true }
    );

    //send mail Password changed
    try {
      const emailResponse = await mailSender(
        updatedUserDetails.email,
        "Password for your account has been updated",
        `Password updated successfully for ${updatedUserDetails.firstName} ${updatedUserDetails.lastName}`
      );
      console.log("Email sent successfully:", emailResponse.response);
    } catch (error) {
      console.log("Error occurred while sending email:", error);
      return res.status(500).json({
        success: false,
        message: "Error occurred while sending email",
      });
    }

    //return response
    return res.status(200).json({
      success: true,
      message: "Password updated successfully!",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while updating password, Please try again!",
    });
  }
};