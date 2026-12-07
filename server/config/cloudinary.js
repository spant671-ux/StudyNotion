const cloudinary = require("cloudinary").v2;

// Configure Cloudinary SDK using environment credentials
exports.cloudinaryConnect = () => {
  try {
    // Initialize Cloudinary with cloud name, API key, and secret
    cloudinary.config({
      cloud_name: process.env.CLOUD_NAME,
      api_key: process.env.API_KEY,
      api_secret: process.env.API_SECRET,
    });
  } catch (error) {
    console.log(error);
  }
};
