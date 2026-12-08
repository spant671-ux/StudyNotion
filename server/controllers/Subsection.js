// Import necessary modules
const Section = require("../models/Section");
const SubSection = require("../models/SubSection");
const { uploadImageToCloudinary } = require("../utils/imageUploader");

// Create a new sub-section for a given section
exports.createSubSection = async (req, res) => {
  try {
    // Extract necessary information from the request body
    const { sectionId, title, timeDuration, description } = req.body;
    const video = req.files?.videoFile;

    // Check if all necessary fields are provided
    if (!sectionId || !title || !timeDuration || !description || !video) {
      return res.status(404).json({
        success: false,
        message: "All subsection fields and lecture video file are required.",
      });
    }

    // Upload the video file to Cloudinary
    const uploadDetails = await uploadImageToCloudinary(
      video,
      process.env.FOLDER_NAME
    );

    // Create a new sub-section with the necessary information
    const SubSectionDetails = await SubSection.create({
      title: title,
      timeDuration: timeDuration,
      description: description,
      videoUrl: uploadDetails.secure_url,
    });

    // Update the corresponding section with the newly created sub-section
    const updatedSection = await Section.findByIdAndUpdate(
      { _id: sectionId },
      { $push: { subSection: SubSectionDetails._id } },
      { new: true }
    ).populate("subSection");
    console.log("Updated Section:", updatedSection);

    // Return the updated section in the response
    return res.status(200).json({
      success: true,
      message: "Sub-section created successfully.",
      data: updatedSection,
    });
  } catch (error) {
    // Handle any errors that may occur during the process
    console.error("Error creating new sub-section:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to create sub-section. Please try again.",
      error: error.message,
    });
  }
};

// Update a sub-section
exports.updateSubSection = async (req, res) => {
  try {
    // Extract fields from request body
    const { sectionId, subSectionId, title, timeDuration, description } =
      req.body;

    // Validate required sub-section ID
    if (!subSectionId) {
      return res.status(400).json({
        success: false,
        message: "Sub-section ID is required.",
      });
    }

    // Find existing sub-section
    const subSection = await SubSection.findById(subSectionId);
    if (!subSection) {
      return res.status(404).json({
        success: false,
        message: "Sub-section not found.",
      });
    }

    // Update text fields if provided
    if (title !== undefined) {
      subSection.title = title;
    }
    if (timeDuration !== undefined) {
      subSection.timeDuration = timeDuration;
    }
    if (description !== undefined) {
      subSection.description = description;
    }

    // Upload and replace video if a new file is provided
    if (req.files && req.files.videoFile !== undefined) {
      const video = req.files.videoFile;
      const uploadDetails = await uploadImageToCloudinary(
        video,
        process.env.FOLDER_NAME
      );
      subSection.videoUrl = uploadDetails.secure_url;
    }

    // Save updated sub-section
    await subSection.save();

    // Fetch populated parent section if sectionId was passed
    const updatedSection = sectionId
      ? await Section.findById(sectionId).populate("subSection")
      : null;

    // Return updated response
    return res.status(200).json({
      success: true,
      message: "Sub-section updated successfully.",
      data: updatedSection || subSection,
    });
  } catch (error) {
    console.error("Error updating sub-section:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update sub-section. Please try again.",
      error: error.message,
    });
  }
};

// Delete a sub-section
exports.deleteSubSection = async (req, res) => {
  try {
    // Extract IDs from request body
    const { subSectionId, sectionId } = req.body;

    // Validate required IDs
    if (!subSectionId || !sectionId) {
      return res.status(400).json({
        success: false,
        message: "Both sub-section ID and section ID are required.",
      });
    }

    // Remove sub-section reference from parent section
    await Section.findByIdAndUpdate(
      { _id: sectionId },
      {
        $pull: {
          subSection: subSectionId,
        },
      }
    );

    // Delete the sub-section document
    const subSection = await SubSection.findByIdAndDelete({
      _id: subSectionId,
    });
    if (!subSection) {
      return res.status(404).json({
        success: false,
        message: "Sub-section not found.",
      });
    }

    // Fetch updated section with remaining sub-sections
    const updatedSection =
      await Section.findById(sectionId).populate("subSection");

    // Return success response
    return res.status(200).json({
      success: true,
      message: "Sub-section deleted successfully.",
      data: updatedSection,
    });
  } catch (error) {
    console.error("Error deleting sub-section:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to delete sub-section. Please try again.",
      error: error.message,
    });
  }
};
