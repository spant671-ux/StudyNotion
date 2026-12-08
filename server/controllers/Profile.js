const Profile = require("../models/Profile");
const User = require("../models/User");
const Course = require("../models/Course");
const { uploadImageToCloudinary } = require("../utils/imageUploader");
// Method for updating a profile
exports.updateProfile = async (req, res) => {
  try {
    // Extract profile fields from request body
    const { dateOfBirth, about, contactNumber, gender } = req.body;
    const id = req.user.id;

    // Find the profile by id
    const userDetails = await User.findById(id);
    if (!userDetails) {
      return res.status(404).json({
        success: false,
        message: "User account not found.",
      });
    }

    const profile = await Profile.findById(userDetails.additionalDetails);
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found.",
      });
    }

    // Update only the fields provided in the request
    if (dateOfBirth !== undefined) {
      profile.dateOfBirth = dateOfBirth;
    }
    if (about !== undefined) {
      profile.about = about;
    }
    if (contactNumber !== undefined) {
      profile.contactNumber = contactNumber;
    }
    if (gender !== undefined) {
      profile.gender = gender;
    }

    // Save the updated profile
    await profile.save();

    // Return updated profile response
    return res.json({
      success: true,
      message: "Profile details updated successfully.",
      profile,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Unable to update profile. Please try again.",
      error: error.message,
    });
  }
};

exports.deleteAccount = async (req, res) => {
  try {
    // TODO: Find More on Job Schedule
    // const job = schedule.scheduleJob("10 * * * * *", function () {
    // 	console.log("The answer to life, the universe, and everything!");
    // });
    // console.log(job);
    // Extract user ID from authenticated token
    const id = req.user.id;

    // Verify user exists
    const user = await User.findById({ _id: id });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found.",
      });
    }

    // Delete Assosiated Profile with the User
    await Profile.findByIdAndDelete({ _id: user.additionalDetails });

    // Unenroll User From All the Enrolled Courses
    await Course.updateMany(
      { studentsEnrolled: id },
      { $pull: { studentsEnrolled: id } }
    );

    // Now Delete User
    await User.findByIdAndDelete({ _id: id });

    // Return confirmation response
    res.status(200).json({
      success: true,
      message: "User account and associated profile deleted successfully.",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Unable to delete user account. Please try again.",
    });
  }
};

// Fetch full profile details for logged-in user
exports.getAllUserDetails = async (req, res) => {
  try {
    // Get authenticated user ID
    const id = req.user.id;

    // Fetch user with populated profile details
    const userDetails = await User.findById(id)
      .populate("additionalDetails")
      .exec();
    console.log(userDetails);

    // Return user data
    res.status(200).json({
      success: true,
      message: "User profile data fetched successfully.",
      data: userDetails,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch user details.",
      error: error.message,
    });
  }
};

// Update user's profile display picture
exports.updateDisplayPicture = async (req, res) => {
  try {
    // Extract uploaded image file and authenticated user ID
    const displayPicture = req.files.displayPicture;
    const userId = req.user.id;

    // Upload resized image to Cloudinary
    const image = await uploadImageToCloudinary(
      displayPicture,
      process.env.FOLDER_NAME,
      1000,
      1000
    );
    console.log(image);

    // Update user's image URL in database
    const updatedProfile = await User.findByIdAndUpdate(
      { _id: userId },
      { image: image.secure_url },
      { new: true }
    );

    // Return updated user profile
    res.send({
      success: true,
      message: "Profile display picture updated successfully.",
      data: updatedProfile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to update display picture. Please try again.",
      error: error.message,
    });
  }
};

// Fetch all courses the authenticated user is enrolled in
exports.getEnrolledCourses = async (req, res) => {
  try {
    // Get authenticated user ID
    const userId = req.user.id;

    // Fetch user document with populated enrolled courses
    const userDetails = await User.findOne({
      _id: userId,
    })
      .populate("courses")
      .exec();

    // Return 400 if user does not exist
    if (!userDetails) {
      return res.status(400).json({
        success: false,
        message: `Could not find user with ID: ${userId}.`,
      });
    }

    // Return list of enrolled courses
    return res.status(200).json({
      success: true,
      message: "Enrolled courses fetched successfully.",
      data: userDetails.courses,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch enrolled courses. Please try again.",
      error: error.message,
    });
  }
};
