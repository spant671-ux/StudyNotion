const RatingAndReview = require("../models/RatingAndReview");
const Course = require("../models/Course");
const { default: mongoose } = require("mongoose");

// Create a new rating and review for an enrolled course
exports.createRating = async (req, res) => {
  try {
    // Get authenticated user ID
    const userId = req.user.id;

    // Extract rating details from request body
    const { rating, review, courseId } = req.body;

    // Validate required rating fields
    if (!rating || !review || !courseId) {
      return res.status(400).json({
        success: false,
        message: "Rating, review, and course ID are required.",
      });
    }

    // Verify the student is enrolled in the course
    const courseDetails = await Course.findOne({
      _id: courseId,
      studentsEnrolled: { $elemMatch: { $eq: userId } },
    });

    if (!courseDetails) {
      return res.status(404).json({
        success: false,
        message: "You must be enrolled in this course to submit a review.",
      });
    }

    // Prevent duplicate reviews from the same user on the same course
    const alreadyReviewed = await RatingAndReview.findOne({
      user: userId,
      course: courseId,
    });
    if (alreadyReviewed) {
      return res.status(403).json({
        success: false,
        message: "You have already reviewed this course.",
      });
    }

    // Create the rating and review document
    const ratingReview = await RatingAndReview.create({
      rating,
      review,
      course: courseId,
      user: userId,
    });

    // Attach the new review reference to the course document
    const updatedCourseDetails = await Course.findByIdAndUpdate(
      { _id: courseId },
      {
        $push: {
          ratingAndReviews: ratingReview._id,
        },
      },
      { new: true }
    );
    console.log(updatedCourseDetails);

    // Return created review response
    return res.status(200).json({
      success: true,
      message: "Rating and review submitted successfully.",
      ratingReview,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Unable to submit rating and review. Please try again.",
      error: error.message,
    });
  }
};

// Calculate average rating for a given course
exports.getAverageRating = async (req, res) => {
  try {
    // Get course ID from request body
    const courseId = req.body.courseId;

    // Validate course ID presence
    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "Course ID is required.",
      });
    }

    // Aggregate average rating across all reviews for the course
    const result = await RatingAndReview.aggregate([
      {
        $match: {
          course: new mongoose.Types.ObjectId(courseId),
        },
      },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
        },
      },
    ]);

    // Return calculated average rating if reviews exist
    if (result.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Average rating fetched successfully.",
        averageRating: result[0].averageRating,
      });
    }

    // Return 0 when no reviews exist yet
    return res.status(200).json({
      success: true,
      message: "No ratings given yet; average rating is 0.",
      averageRating: 0,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Unable to calculate average rating.",
      error: error.message,
    });
  }
};

// Fetch all ratings and reviews sorted by highest rating
exports.getAllRating = async (req, res) => {
  try {
    // Query all reviews with populated user and course details
    const allReviews = await RatingAndReview.find({})
      .sort({ rating: "desc" })
      .populate({
        path: "user",
        select: "firstName lastName email image",
      })
      .populate({
        path: "course",
        select: "courseName",
      })
      .exec();

    // Return reviews list
    return res.status(200).json({
      success: true,
      message: "All ratings and reviews fetched successfully.",
      data: allReviews,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch ratings and reviews.",
      error: error.message,
    });
  }
};
