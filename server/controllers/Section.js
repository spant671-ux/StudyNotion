const Section = require("../models/Section");
const Course = require("../models/Course");

exports.createSection = async (req, res) => {
  try {
    //data fetch
    const { sectionName, courseId } = req.body;
    //data validation
    if (!sectionName || !courseId) {
      return res.status(400).json({
        success: false.valueOf,
        message: "Missing Properties",
      });
    }
    //create section
    const newSection = await Section.create({ sectionName });
    //update course with section ObjectID
    //use populate to replace sections/ subsections both in the updatedcoursedetails
    const updatedCourseDetails = await Course.findByIdAndUpdate(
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
    //return response
    return res.status(200).json({
      success: true,
      message: "Section created successfully",
      updatedCourseDetails,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to create section",
      error: error.message,
    });
  }
};

exports.updateSection = async (req, res) => {
  try {
    //data input
    const { sectionName, sectionId } = req.body;
    //data validation
    if (!sectionName || !sectionId) {
      return res.status(400).json({
        success: false.valueOf,
        message: "Missing Properties",
      });
    }
    //update data
    const section = await Section.findById(
      sectionId,
      { sectionName },
      { new: true }
    );
    //return res
    return res.status(200).json({
      success: true,
      message: "Section updated successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to create section",
      error: error.message,
    });
  }
};

exports.deleteSection = async (req, res) => {
  try {
    //get id - assuming that we are sending id in params
    const { sectionId } = req.body;
    //use findByIdAndDelete
    await Section.findByIdAndDelete(sectionId);
    //return response
    return res.status(200).json({
      success: true,
      message: "Section deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete section",
      error: error.message,
    });
  }
};
