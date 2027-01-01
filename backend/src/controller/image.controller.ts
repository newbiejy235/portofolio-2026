import { db } from "../config/db";
import { Request, Response } from "express";
import { aboutMe } from "../config/schema";
import { eq } from "drizzle-orm";
import cloudinary from "../config/cloudinary";
import { imageUploader } from "../lib/cloudinary.lib";
import { deleteUploader } from "../lib/cloudinary.lib";

export class ImageManagement {
  addImage = async (req: Request, res: Response) => {
    try {
      const { title, description } = req.body;

      let imageUrl: string | undefined;
      let publicUrl: string | undefined;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "masukan image terlebih dahulu",
        });
      }

      const imageUpload = await imageUploader(req.file.buffer);
      imageUrl = imageUpload.secure_url;
      publicUrl = imageUpload.public_id;

      await db.insert(aboutMe).values({
        title: title,
        description: description,
        img_url: imageUrl,
        publicId: publicUrl,
      });

      const result = await db
        .select()
        .from(aboutMe)
        .where(eq(aboutMe.title, title))
        .limit(1);

      return res.status(201).json({
        success: true,
        message: "berhasil menambahkan data about",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };

  getImage = async (req: Request, res: Response) => {
    try {
      const result = await db.select().from(aboutMe);
      if (result.length == 0) {
        return res.status(404).json({
          success: false,
          message: "data masih kosong",
        });
      }

      return res.status(200).json({
        success: true,
        message: "berhasil mendapatkan data about",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };

  editImages = async (req: Request, res: Response) => {
    try {
      const { about_id } = req.params;
      const { title, description, status } = req.body;
      const [isExist] = await db
        .select()
        .from(aboutMe)
        .where(eq(aboutMe.about_id, Number(about_id)))
        .limit(1);

      if (!isExist) {
        return res.status(404).json({
          success: false,
          message: "aboutMe tidak ditemukan",
        });
      }

      let imageUrl: string | undefined;
      let publicUrl: string | undefined;

      if (!req.file) {
        try {
          const [existData] = await db
            .select()
            .from(aboutMe)
            .where(eq(aboutMe.about_id, Number(about_id)))
            .limit(1);

          await db
            .update(aboutMe)
            .set({
              title: title,
              img_url: existData.img_url,
              publicId: existData.publicId,
              description: description,
              status: status,
            })
            .where(eq(aboutMe.about_id, Number(about_id)));

          return res.status(200).json({
            success: true,
            message: "berhasil edit aboutMe",
          });
        } catch (error) {
          return res.status(500).json({
            success: false,
            message: "gagall edit image",
          });
        }
      }

      const imageUpload = await imageUploader(req.file!.buffer);
      imageUrl = imageUpload.secure_url;
      publicUrl = imageUpload.public_id;

      await db
        .update(aboutMe)
        .set({
          title: title,
          description: description,
          img_url: imageUrl,
          publicId: publicUrl,
          status: status,
        })
        .where(eq(aboutMe.about_id, Number(about_id)));

      deleteUploader(isExist.publicId);

      return res.status(200).json({
        success: true,
        message: "berhasil edit aboutMe",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  };
}

export default new ImageManagement();
