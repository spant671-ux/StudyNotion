const { instance } = require("../config/razorpay");
const Course = require("../models/Course");
const User = require("../models/User");
const mailSender = require("../utils/mailSender");
const {
  courseEnrollmentEmail,
} = require("../mail/templates/courseEnrollmentEmail");
const { default: mongoose } = require("mongoose");
const crypto = require("crypto");

// Capture payment and initiate the Razorpay order
exports.capturePayment = async (req, res) => {
  // Get course ID and authenticated user ID
  const { course_id } = req.body;
  const userId = req.user.id;

  // Validate course ID presence
  if (!course_id) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid course ID.",
    });
  }

  // Fetch course details and verify enrollment status
  let course;
  try {
    // Check if course exists
    course = await Course.findById(course_id);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found. Please check the course ID.",
      });
    }

    // Check if student is already enrolled in the course
    const uid = new mongoose.Types.ObjectId(userId);
    if (course.studentsEnrolled.includes(uid)) {
      return res.status(400).json({
        success: false,
        message: "You are already enrolled in this course.",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }

  // Prepare Razorpay order payload (amount in paise)
  const amount = course.price;
  const currency = "INR";

  const options = {
    amount: amount * 100,
    currency,
    receipt: Date.now().toString(),
    notes: {
      courseId: course_id,
      userId,
    },
  };

  try {
    // Create payment order via Razorpay SDK
    const paymentResponse = await instance.orders.create(options);
    console.log(paymentResponse);

    // Return order details to frontend
    return res.status(200).json({
      success: true,
      message: "Payment order initiated successfully.",
      courseName: course.courseName,
      courseDescription: course.courseDescription,
      thumbnail: course.thumbnail,
      orderId: paymentResponse.id,
      currency: paymentResponse.currency,
      amount: paymentResponse.amount,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Could not initiate payment order. Please try again.",
    });
  }
};

// Verify Razorpay webhook signature and enroll student
exports.verifySignature = async (req, res) => {
  const webhookSecret = "12345678";

  // Extract signature header sent by Razorpay
  const signature = req.headers["x-razorpay-signature"];

  // Compute HMAC SHA-256 digest of request body
  const shasum = crypto.createHmac("sha256", webhookSecret);
  shasum.update(JSON.stringify(req.body));
  const digest = shasum.digest("hex");

  // Compare incoming signature with computed digest
  if (signature === digest) {
    console.log("Payment is Authorised");

    // Extract course and user IDs attached in order notes
    const { courseId, userId } = req.body.payload.payment.entity.notes;

    try {
      // Enroll student in the purchased course
      const enrolledCourse = await Course.findOneAndUpdate(
        { _id: courseId },
        { $push: { studentsEnrolled: userId } },
        { new: true }
      );

      if (!enrolledCourse) {
        return res.status(500).json({
          success: false,
          message: "Enrolled course could not be found.",
        });
      }

      console.log(enrolledCourse);

      // Add course reference to student's enrolled courses list
      const enrolledStudent = await User.findOneAndUpdate(
        { _id: userId },
        { $push: { courses: courseId } },
        { new: true }
      );

      if (!enrolledStudent) {
        return res.status(404).json({
          success: false,
          message: "Enrolled student account could not be found.",
        });
      }

      console.log(enrolledStudent);

      // Send enrollment confirmation email using template
      const emailResponse = await mailSender(
        enrolledStudent.email,
        "Course Enrollment Confirmation - StudyNotion",
        courseEnrollmentEmail(
          enrolledCourse.courseName,
          `${enrolledStudent.firstName} ${enrolledStudent.lastName}`
        )
      );

      console.log(emailResponse);

      // Return confirmation response
      return res.status(200).json({
        success: true,
        message: "Payment signature verified and course added to your account.",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  } else {
    // Reject mismatched webhook signature
    return res.status(400).json({
      success: false,
      message: "Invalid payment signature. Request could not be verified.",
    });
  }
};
