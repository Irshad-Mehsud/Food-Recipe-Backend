import { v2 as cloudinary } from 'cloudinary';
import fs from "fs-extra";
import sharp from 'sharp';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const upLoadToCloudinary = async (filePath, mimeType) => {
  try {
    if (!filePath) throw new Error("File path is required.");

    if (!mimeType) {
      // Try to detect MIME type from file
      const { fileTypeFromFile } = await import('file-type');
      const fileTypeResult = await fileTypeFromFile(filePath);
      mimeType = fileTypeResult ? fileTypeResult.mime : null;
      if (!mimeType) throw new Error("Could not determine MIME type.");
    }

    const isImage = mimeType.startsWith("image/");
    const isVideo = mimeType.startsWith("video/");

    if (!isImage && !isVideo) {
      throw new Error(`Unsupported file type: ${mimeType}`);
    }

    let uploadPath = filePath;

    // ⬇ If image → compress with sharp
    if (isImage) {
      const uploadDir = path.dirname(filePath);
      const originalName = path.basename(filePath);
      const compressedFile = originalName + ".webp";
      const compressedPath = path.join(uploadDir, compressedFile);

      await sharp(filePath).webp({ quality: 20 }).toFile(compressedPath);

      uploadPath = compressedPath;
    }

    // ⬇ Upload (auto handles image + video)
    const result = await cloudinary.uploader.upload(uploadPath, {
      folder: "social-media-app",
      resource_type: "auto", // auto-detect!
    });

    // Delete files
    if (await fs.pathExists(filePath)) await fs.remove(filePath);
    if (uploadPath !== filePath && await fs.pathExists(uploadPath)) {
      await fs.remove(uploadPath);
    }

    return result.secure_url;

  } catch (err) {
    console.error("Cloudinary upload failed:", err);

    // cleanup
    if (await fs.pathExists(filePath)) await fs.remove(filePath);

    throw err;
  }
};

export default upLoadToCloudinary;