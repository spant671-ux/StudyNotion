// Import the required modules
const express = require("express");
const router = express.Router();

// Import payment controllers and auth middlewares
const { capturePayment, verifySignature } = require("../controllers/Payments");
const { auth, isStudent } = require("../middlewares/auth");

// Payment routes
router.post("/capturePayment", auth, isStudent, capturePayment);
router.post("/verifySignature", verifySignature);

module.exports = router;
