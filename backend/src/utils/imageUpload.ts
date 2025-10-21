import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (file: any, mimeType?: string) => {
  const result = await cloudinary.uploader.upload(file, {
    folder: "expo-chat-app",
  });
  return result;
};

export const deleteImage = async (imageUrl: string) => {
  const parts = imageUrl.split("/");
  const uploadIndex = parts.indexOf("upload");
  if (uploadIndex === -1) throw new Error("Invalid Cloudinary URL");

  const publicIdWithVersion = parts.slice(uploadIndex + 2).join("/");
  const publicId = publicIdWithVersion.replace(/\.[^/.]+$/, "");

  return await cloudinary.uploader.destroy(publicId);
};
