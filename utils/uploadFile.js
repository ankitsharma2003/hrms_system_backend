import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

const uploadToCloudinary = async (localFilePath, folder = 'uploads') => {
  if (!localFilePath) return null;

  try {
    const result = await cloudinary.uploader.upload(localFilePath, {
      folder,
      resource_type: 'auto',
    });

    return result;
  } catch (error) {
    console.log("Cloudinary error", error);
    throw error;
  } finally {
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
  }
};

export default uploadToCloudinary;
