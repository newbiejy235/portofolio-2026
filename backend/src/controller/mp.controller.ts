import { db } from "../config/db";
import { Request, Response } from "express";
import { mpThree } from "../config/schema";
import { eq } from "drizzle-orm";
import cloudinary from "../config/cloudinary";
import { mpThreeUploader } from "../lib/cloudinary.lib";

export class AudioManagement {
  addAudio = async (req: Request, res: Response) => {
    try {
      const { title } = req.body;
      const [isExist] = await db
        .select()
        .from(mpThree)
        .where(eq(mpThree.title, title))
        .limit(1);

      if (isExist) {
        return res.status(409).json({
          success: false,
          message: "audio sudah ada",
        });
      }

      let audioUrl: string | undefined;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "masukan audio terlebih dahulu",
        });
      }

      const audioUpload = await mpThreeUploader(req.file.buffer);
      audioUrl = audioUpload.secure_url;

      await db.insert(mpThree).values({
        title: title,
        record: audioUrl,
      });

      const result = await db
        .select()
        .from(mpThree)
        .where(eq(mpThree.title, title))
        .limit(1);

      return res.status(201).json({
        success: true,
        message: "berhasil menambahkan audio",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };
}

export default new AudioManagement();
