import { Request, Response } from "express";
import { deleteImage, uploadImage } from "../utils/imageUpload";
import { User } from "../models/user.model";
import { generateToken } from "../utils/token";
import fs from "fs";

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const file = req.file;

    if (!name && !file) {
      return res.status(400).json({
        success: false,
        message: "Please provide name and avatar",
      });
    }

    if (name.length > 20 || name.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Name should be between 3 and 20 characters",
      });
    }

    let cloudinaryResponse;
    if (file) {
      cloudinaryResponse = await uploadImage(file.path);
      fs.unlinkSync(file.path);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user?.id,
      { name: name, avatar: cloudinaryResponse?.secure_url },
      { new: true },
    );
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const token = generateToken(updatedUser);
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      token,
      user: {
        name: updatedUser.name,
        avatar: updatedUser?.avatar,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const removeAvatar = async (req: Request, res: Response) => {
  try {
    const avatarUrl = req.user?.avatar;
    if (!avatarUrl) {
      return res.status(400).json({
        success: false,
        message: "No avatar found",
      });
    }

    await deleteImage(avatarUrl);
    const updatedUser = await User.findByIdAndUpdate(
      req.user?.id,
      { avatar: null },
      { new: true },
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const token = generateToken(updatedUser);
    return res.status(200).json({
      success: true,
      message: "Avatar removed successfully",
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const getContacts = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const users = await User.find({ _id: { $ne: userId } }).lean();

    const contacts = users.map((user) => ({
      id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar || "",
    }));

    res.status(200).json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const uploadFile = async (req: Request, res: Response) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({
        success: false,
        message: "Please provide image",
      });
    }

    const cloudinaryResponse = await uploadImage(file.path);

    if (!cloudinaryResponse) {
      return res.status(400).json({
        success: false,
        message: "Unable to upload file",
      });
    }

    fs.unlinkSync(file.path);

    return res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      url: cloudinaryResponse.secure_url,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
