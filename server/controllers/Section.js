const Section = require("../models/Section");
const Course = require("../models/Course");
// CREATE a new section
exports.createSection = async (req, res) => {
  try {
    // Extract the required properties from the request body
    const { sectionName, courseId } = req.body;

    // Validate the input
    if (!sectionName || !courseId) {
      return res.status(400).json({
        success: false,
        message: "Section name and course ID are required.",
      });
    }

    // Create a new section with the given name
    const newSection = await Section.create({ sectionName });

    // Add the new section to the course's content array
    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      {
        $push: {
          courseContent: newSection._id,
        },
      },
      { new: true }
    )
      .populate({
        path: "courseContent",
        populate: {
          path: "subSection",
        },
      })
      .exec();

    // Return the updated course object in the response
    res.status(200).json({
      success: true,
      message: "Course section created successfully.",
      updatedCourse,
    });
  } catch (error) {
    // Handle errors
    res.status(500).json({
      success: false,
      message: "Unable to create section. Please try again.",
      error: error.message,
    });
  }
};

// UPDATE a section
exports.updateSection = async (req, res) => {
  try {
    // Extract updated name and section ID
    const { sectionName, sectionId } = req.body;

    // Update section in database
    const section = await Section.findByIdAndUpdate(
      sectionId,
      { sectionName },
      { new: true }
    );

    // Return updated section response
    res.status(200).json({
      success: true,
      message: "Course section updated successfully.",
      data: section,
    });
  } catch (error) {
    console.error("Error updating section:", error);
    res.status(500).json({
      success: false,
      message: "Unable to update section. Please try again.",
    });
  }
};

// DELETE a section
exports.deleteSection = async (req, res) => {
  try {
    // Extract section ID from route params
    const { sectionId } = req.params;

    // Delete section by ID
    await Section.findByIdAndDelete(sectionId);

    // Return confirmation response
    res.status(200).json({
      success: true,
      message: "Course section deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting section:", error);
    res.status(500).json({
      success: false,
      message: "Unable to delete section. Please try again.",
    });
  }
};
