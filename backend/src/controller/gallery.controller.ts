import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { galerry } from "../config/schema";
import { Request, Response } from "express";
import {
  galleryImageUploader,
  galleryVideoUploader,
} from "../lib/cloudinary.lib";

export class GalleryManagement {
  add = async (req: Request, res: Response) => {
    try {
      const { title, description, type } = req.body;
      const [isExist] = await db
        .select()
        .from(galerry)
        .where(eq(galerry.title, title));
      if (isExist) {
        return res.status(409).json({
          success: false,
          message: "conflict, data is already exist",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "add image or video first",
        });
      }

      let imageUrl: string | undefined;
      let imgPublicUrl: string | undefined;

      let videoUrl: string | undefined;
      let vdoPublicUrl: string | undefined;

      if (type == "image") {
        const upload = await galleryImageUploader(req.file.buffer);
        imageUrl = upload.secure_url;
        imgPublicUrl = upload.public_id;

        const addImg = await db.insert(galerry).values({
          title: title,
          description: description,
          type: type,
          gallery_url: imageUrl,
          publicId: imgPublicUrl,
        });

        return res.status(201).json({
          success: true,
          message: "data succesfully store",
        });
      } else if (type == "video") {
        const upload = await galleryVideoUploader(req.file.buffer);
        videoUrl = upload.secure_url;
        vdoPublicUrl = upload.public_id;
        const addVdo = await db.insert(galerry).values({
          title: title,
          description: description,
          type: type,
          gallery_url: videoUrl,
          publicId: vdoPublicUrl,
        });

        return res.status(201).json({
          success: true,
          message: "data succesfully store",
        });
      } else {
        return res.status(400).json({
          success: false,
          message: "type not found, try to type [image or video]",
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  };

  get = async (req: Request, res: Response) => {
    try {
      const result = await db.select().from(galerry);
      if (result.length == 0) {
        return res.status(404).json({
          success: false,
          message: "data not found or empty",
        });
      }

      return res.status(200).json({
        success: true,
        message: "get data successfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  };
}

export default new GalleryManagement();
