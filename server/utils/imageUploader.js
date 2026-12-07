const cloudinary = require("cloudinary").v2;

// Upload image or video file to Cloudinary with optional sizing/quality
exports.uploadImageToCloudinary = async (file, folder, height, quality) => {
  // Build upload options for target Cloudinary folder
  const options = { folder };

  if (height) {
    options.height = height;
  }
  if (quality) {
    options.quality = quality;
  }

  // Let Cloudinary detect image vs video automatically
  options.resource_type = "auto";

  // Upload temporary file path to Cloudinary
  return await cloudinary.uploader.upload(file.tempFilePath, options);
};
