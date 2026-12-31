import { Response, Request, NextFunction } from "express";
import { uploadImage } from "./imageUploader.middleware";
import { uploadVideo } from "./videoUploader.middleware";

export const Galleryvalidation = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const uploaderType = req.query.types;

  if (uploaderType === "image") {
    return uploadImage(req, res, next);
  }

  if (uploaderType === "video") {
    return uploadVideo(req, res, next);
  }

  return res.status(400).json({
    success: false,
    message: "type not exist, try to use [image or video]",
  });
};
