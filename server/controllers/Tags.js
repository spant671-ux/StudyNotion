const Tag = require("../models/tags");

// Create a new tag
exports.createTag = async (req, res) => {
  try {
    // Fetch tag fields from request body
    const { name, description } = req.body;

    // Validate required fields
    if (!name || !description) {
      return res.status(400).json({
        success: false,
        message: "Tag name and description are required.",
      });
    }

    // Create tag entry in database
    const tagDetails = await Tag.create({
      name: name,
      description: description,
    });
    console.log(tagDetails);

    // Return success response
    return res.status(200).json({
      success: true,
      message: "Tag created successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Fetch all tags
exports.showAlltags = async (req, res) => {
  try {
    // Query only name and description for all tags
    const allTags = await Tag.find({}, { name: true, description: true });

    // Return tags list
    res.status(200).json({
      success: true,
      message: "All tags fetched successfully.",
      allTags,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
