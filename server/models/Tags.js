const mongoose = require("mongoose");

// Define the Tag schema
const tagsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  },
});

// Export the Tag model
module.exports = mongoose.model("Tag", tagsSchema);
