const Category = require("../models/Category");

// Create a new category
exports.createCategory = async (req, res) => {
  try {
    // Extract category details from request body
    const { name, description } = req.body;

    // Validate required name field
    if (!name) {
      return res
        .status(400)
        .json({ success: false, message: "Category name is required." });
    }

    // Save category in database
    const CategorysDetails = await Category.create({
      name: name,
      description: description,
    });
    console.log(CategorysDetails);

    // Return success response
    return res.status(200).json({
      success: true,
      message: "Category created successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to create category. Please try again.",
      error: error.message,
    });
  }
};

// Fetch all categories
exports.showAllCategories = async (req, res) => {
  try {
    // Query only name and description for all categories
    const allCategorys = await Category.find(
      {},
      { name: true, description: true }
    );

    // Return categories list
    res.status(200).json({
      success: true,
      message: "All categories fetched successfully.",
      data: allCategorys,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.categoryPageDetails = async (req, res) => {
  try {
    const { categoryId } = req.body;

    // Validate category ID presence
    if (!categoryId) {
      return res.status(400).json({
        success: false,
        message: "Category ID is required.",
      });
    }

    // Get courses for the specified category
    const selectedCategory = await Category.findById(categoryId)
      .populate("courses")
      .exec();
    console.log(selectedCategory);
    // Handle the case when the category is not found
    if (!selectedCategory) {
      console.log("Category not found.");
      return res
        .status(404)
        .json({ success: false, message: "Selected category not found." });
    }
    // Handle the case when there are no courses
    if (selectedCategory.courses.length === 0) {
      console.log("No courses found for the selected category.");
      return res.status(404).json({
        success: false,
        message: "No courses are currently available in this category.",
      });
    }

    const selectedCourses = selectedCategory.courses;

    // Get courses for other categories
    const categoriesExceptSelected = await Category.find({
      _id: { $ne: categoryId },
    }).populate("courses");
    let differentCourses = [];
    for (const category of categoriesExceptSelected) {
      differentCourses.push(...category.courses);
    }

    // Get top-selling courses across all categories (by enrollment count)
    const allCategories = await Category.find().populate("courses");
    const allCourses = allCategories.flatMap((category) => category.courses);
    const mostSellingCourses = allCourses
      .sort(
        (a, b) =>
          (b.studentsEnrolled?.length || 0) - (a.studentsEnrolled?.length || 0)
      )
      .slice(0, 10);

    // Return grouped course recommendations
    res.status(200).json({
      success: true,
      message: "Category course details fetched successfully.",
      selectedCourses: selectedCourses,
      differentCourses: differentCourses,
      mostSellingCourses: mostSellingCourses,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch category course details.",
      error: error.message,
    });
  }
};
