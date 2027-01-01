import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { galerryCaraousel } from "../config/schema";
import { Response, Request } from "express";
import { galleryImageUploader } from "../lib/cloudinary.lib";

export class GalleryCaraouselManagement {
  add = async (req: Request, res: Response) => {
    try {
      const { title } = req.body;
      const [isExist] = await db
        .select()
        .from(galerryCaraousel)
        .where(eq(galerryCaraousel.title, title));
      if (isExist) {
        return res.status(409).json({
          success: false,
          message: "conflict, data is already exist",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "add image first",
        });
      }

      let imageUrl: string | undefined;
      let imgPublicUrl: string | undefined;

      const upload = await galleryImageUploader(req.file.buffer);
      imageUrl = upload.secure_url;
      imgPublicUrl = upload.public_id;

      const addImg = await db.insert(galerryCaraousel).values({
        title: title,
        image_url: imageUrl,
        publicId: imgPublicUrl,
      });

      return res.status(201).json({
        success: true,
        message: "data succesfully store",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  };

  get = async (req: Request, res: Response) => {
    try {
      const result = await db.select().from(galerryCaraousel);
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

export default new GalleryCaraouselManagement();
