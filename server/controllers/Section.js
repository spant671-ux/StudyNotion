const Section = require("../models/Section");
const Course = require("../models/Course");
const SubSection = require("../models/SubSection");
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

    // Validate required fields
    if (!sectionName || !sectionId) {
      return res.status(400).json({
        success: false,
        message: "Section name and section ID are required.",
      });
    }

    // Update section in database
    const section = await Section.findByIdAndUpdate(
      sectionId,
      { sectionName },
      { new: true }
    );
    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Section not found.",
      });
    }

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
    // Extract section ID (and optional courseId) from body or params
    const sectionId = req.body?.sectionId || req.params?.sectionId;
    const { courseId } = req.body || {};

    if (!sectionId) {
      return res.status(400).json({
        success: false,
        message: "Section ID is required.",
      });
    }

    // Find section to verify existence and clean up child sub-sections
    const section = await Section.findById(sectionId);
    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Section not found.",
      });
    }

    // Remove section reference from course if courseId is provided
    if (courseId) {
      await Course.findByIdAndUpdate(courseId, {
        $pull: { courseContent: sectionId },
      });
    }

    // Delete child sub-sections belonging to this section
    if (section.subSection?.length > 0) {
      await SubSection.deleteMany({ _id: { $in: section.subSection } });
    }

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
