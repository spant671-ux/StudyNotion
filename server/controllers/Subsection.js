const SubSection = require("../models/SubSection");
const Section = require("../models/Section");
const { uploadImageToCloudinary } = require("../utils/imageUploader");

//create Subsection
exports.createSubSection = async (req, res) => {
  try {
    //fetch data from req.body
    const { sectionId, title, timeDuration, description } = req.body;
    //extract file/video
    const video = req.files.videoFile;
    //validation
    if (!sectionId || !title || !timeDuration || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }
    //upload video to cloudinary
    const uploadDetails = await uploadImageToCloudinary(
      video,
      process.env.FOLDER_NAME
    );
    //create a subsection
    const SubSectionDetails = await SubSection.create({
      title: title,
      timeDuration: timeDuration,
      description: description,
      videoUrl: uploadDetails.secure_url,
    });
    //update section with this subsection ObjectId
    const updatedSection = await Section.findByIdAndUpdate(
      { _id: sectionId },
      {
        $push: {
          subSection: SubSectionDetails._id,
        },
      },
      { new: true }
    ).populate("subSection");
    //log updated section here, after adding populate query
    console.log("Updated Section:", updatedSection);
    //return response
    return res.status(200).json({
      success: true,
      message: "Subsection created successfully",
      updatedSection,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

//update subsection
exports.updateSubSection = async (req, res) => {
  try {
    //fetch data from req.body
    const { sectionId, subSectionId, title, timeDuration, description } =
      req.body;

    //validation
    if (!subSectionId) {
      return res.status(400).json({
        success: false,
        message: "Missing Properties",
      });
    }

    const subSection = await SubSection.findById(subSectionId);
    if (!subSection) {
      return res.status(404).json({
        success: false,
        message: "SubSection not found",
      });
    }

    //update fields if provided
    if (title !== undefined) {
      subSection.title = title;
    }
    if (timeDuration !== undefined) {
      subSection.timeDuration = timeDuration;
    }
    if (description !== undefined) {
      subSection.description = description;
    }
    if (req.files && req.files.videoFile !== undefined) {
      const video = req.files.videoFile;
      const uploadDetails = await uploadImageToCloudinary(
        video,
        process.env.FOLDER_NAME
      );
      subSection.videoUrl = uploadDetails.secure_url;
    }

    await subSection.save();

    //fetch updated section if sectionId is provided
    const updatedSection = sectionId
      ? await Section.findById(sectionId).populate("subSection")
      : null;

    //return response
    return res.status(200).json({
      success: true,
      message: "Subsection updated successfully",
      data: updatedSection || subSection,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to update subsection",
      error: error.message,
    });
  }
};

//delete subsection
exports.deleteSubSection = async (req, res) => {
  try {
    //fetch data from req.body
    const { subSectionId, sectionId } = req.body;

    //validation
    if (!subSectionId || !sectionId) {
      return res.status(400).json({
        success: false,
        message: "Missing Properties",
      });
    }

    //remove subsection reference from section
    await Section.findByIdAndUpdate(
      { _id: sectionId },
      {
        $pull: {
          subSection: subSectionId,
        },
      }
    );

    //delete subsection
    const subSection = await SubSection.findByIdAndDelete({
      _id: subSectionId,
    });
    if (!subSection) {
      return res.status(404).json({
        success: false,
        message: "SubSection not found",
      });
    }

    //fetch updated section
    const updatedSection =
      await Section.findById(sectionId).populate("subSection");

    //return response
    return res.status(200).json({
      success: true,
      message: "Subsection deleted successfully",
      data: updatedSection,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete subsection",
      error: error.message,
    });
  }
};
