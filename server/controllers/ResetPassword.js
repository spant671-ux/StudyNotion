const User = require("../models/User");
const mailSender = require("../utils/mailSender");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

// Generate and email a password reset token
exports.resetPasswordToken = async (req, res) => {
  try {
    // Get email from request body
    const email = req.body.email;

    // Validate email presence
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please provide an email address.",
      });
    }

    // Verify user exists for this email
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.json({
        success: false,
        message: `No account is registered with ${email}. Please enter a valid registered email.`,
      });
    }

    // Generate random reset token
    const token = crypto.randomBytes(20).toString("hex");

    // Store token and expiry time on user document
    const updatedDetails = await User.findOneAndUpdate(
      { email: email },
      {
        token: token,
        resetPasswordExpires: Date.now() + 3600000,
      },
      { new: true }
    );
    console.log("DETAILS", updatedDetails);

    // Build frontend reset link
    const url = `http://localhost:3000/update-password/${token}`;

    // Send reset link via email
    await mailSender(
      email,
      "Password Reset",
      `Your Link for email verification is ${url}. Please click this url to reset your password.`
    );

    // Return success response
    res.json({
      success: true,
      message:
        "Password reset email sent successfully. Please check your inbox.",
    });
  } catch (error) {
    return res.json({
      error: error.message,
      success: false,
      message: "Unable to send password reset email. Please try again.",
    });
  }
};

// Reset password using valid token
exports.resetPassword = async (req, res) => {
  try {
    // Extract passwords and reset token from request body
    const { password, confirmPassword, token } = req.body;

    // Validate required fields
    if (!password || !confirmPassword || !token) {
      return res.status(400).json({
        success: false,
        message: "Password, confirm password, and reset token are required.",
      });
    }

    // Check if password and confirm password match
    if (confirmPassword !== password) {
      return res.json({
        success: false,
        message: "Password and confirm password do not match.",
      });
    }

    // Look up user by reset token
    const userDetails = await User.findOne({ token: token });
    if (!userDetails) {
      return res.json({
        success: false,
        message: "Invalid password reset token.",
      });
    }

    // Verify token has not expired
    if (!(userDetails.resetPasswordExpires > Date.now())) {
      return res.status(403).json({
        success: false,
        message:
          "Your password reset token has expired. Please request a new reset link.",
      });
    }

    // Hash new password, update user record, and invalidate reset token
    const encryptedPassword = await bcrypt.hash(password, 10);
    await User.findOneAndUpdate(
      { token: token },
      {
        password: encryptedPassword,
        token: undefined,
        resetPasswordExpires: undefined,
      },
      { new: true }
    );

    // Return success response
    res.json({
      success: true,
      message: "Your password has been reset successfully.",
    });
  } catch (error) {
    return res.json({
      error: error.message,
      success: false,
      message: "Unable to update password. Please try again.",
    });
  }
};
