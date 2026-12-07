const mongoose = require("mongoose");

// Define the CourseProgress schema
const courseProgress = new mongoose.Schema({
  courseID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  },
  completedVideos: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubSection",
    },
  ],
});

// Export the CourseProgress model
module.exports = mongoose.model("courseProgress", courseProgress);
