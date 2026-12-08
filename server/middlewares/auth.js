const jwt = require("jsonwebtoken");
require("dotenv").config();
const User = require("../models/User");

// Verify JWT authentication middleware
exports.auth = async (req, res, next) => {
  try {
    // Extract token from cookies, body, or Authorization header
    const token =
      req.cookies?.token ||
      req.body?.token ||
      req.header("Authorization")?.replace("Bearer ", "");

    // Reject request if token is missing
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing.",
      });
    }

    // Verify JWT token and attach decoded payload to req.user
    try {
      const decode = jwt.verify(token, process.env.JWT_SECRET);
      console.log(decode);
      req.user = decode;
    } catch (err) {
      // Handle invalid or expired token
      return res.status(401).json({
        success: false,
        message: "Authentication token is invalid or expired.",
      });
    }

    // Continue to next middleware or route handler
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Unable to validate authentication token.",
    });
  }
};

// Restrict access to Student accounts
exports.isStudent = async (req, res, next) => {
  try {
    // Check user role from decoded JWT payload
    if (req.user.accountType !== "Student") {
      return res.status(401).json({
        success: false,
        message: "Access denied. This route is restricted to Students only.",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify user role. Please try again.",
    });
  }
};

// Restrict access to Instructor accounts
exports.isInstructor = async (req, res, next) => {
  try {
    // Check user role from decoded JWT payload
    if (req.user.accountType !== "Instructor") {
      return res.status(401).json({
        success: false,
        message: "Access denied. This route is restricted to Instructors only.",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify user role. Please try again.",
    });
  }
};

// Restrict access to Admin accounts
exports.isAdmin = async (req, res, next) => {
  try {
    // Check user role from decoded JWT payload
    if (req.user.accountType !== "Admin") {
      return res.status(401).json({
        success: false,
        message: "Access denied. This route is restricted to Admins only.",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify user role. Please try again.",
    });
  }
};
