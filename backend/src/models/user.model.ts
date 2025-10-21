import { Schema, model } from "mongoose";
import type { UserProps } from "../types";

const userSchema = new Schema<UserProps>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

export const User = model<UserProps>("User", userSchema);
