import { Router } from "express";
import {
  getContacts,
  removeAvatar,
  updateProfile,
  uploadFile,
} from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload.middleware";

const userRouter = Router();

userRouter.post(
  "/updateProfile",
  authMiddleware,
  upload.single("avatar"),
  updateProfile,
);
userRouter.put("/removeAvatar", authMiddleware, removeAvatar);
userRouter.get("/getContacts", authMiddleware, getContacts);
userRouter.post(
  "/uploadFile",
  authMiddleware,
  upload.single("file"),
  uploadFile,
);

export default userRouter;
