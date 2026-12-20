import { db } from "../config/db";
import { Request, Response } from "express";
import { mpThree } from "../config/schema";
import { eq, exists } from "drizzle-orm";
import cloudinary from "../config/cloudinary";
import { mpThreeUploader } from "../lib/cloudinary.lib";
import { deleteUploaderAudio } from "../lib/cloudinary.lib";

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
      let public_id: string | undefined;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "masukan audio terlebih dahulu",
        });
      }

      const audioUpload = await mpThreeUploader(req.file.buffer);
      audioUrl = audioUpload.secure_url;
      public_id = audioUpload.public_id;

      await db.insert(mpThree).values({
        title: title,
        record: audioUrl,
        publicId: public_id,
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
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };

  getAudio = async (req: Request, res: Response) => {
    try {
      const result = await db.select().from(mpThree);
      if (result.length == 0) {
        return res.status(404).json({
          success: false,
          message: "data masih kosong, upload audio dulu",
        });
      }

      return res.status(200).json({
        success: true,
        message: "berhasil mendapatkan data audio",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };

  editAudio = async (req: Request, res: Response) => {
    try {
      const { mp_id } = req.params;
      const { title, status } = req.body;
      const [isExist] = await db
        .select()
        .from(mpThree)
        .where(eq(mpThree.mp_id, Number(mp_id)))
        .limit(1);

      if (!isExist) {
        return res.status(404).json({
          success: false,
          message: "mpThree tidak ditemukan",
        });
      }

      let audioUrl: string | undefined;
      let public_id: string | undefined;

      if (!req.file) {
        try {
          const [existData] = await db
            .select()
            .from(mpThree)
            .where(eq(mpThree.mp_id, Number(mp_id)))
            .limit(1);

          await db
            .update(mpThree)
            .set({
              title: title,
              record: existData.record,
              publicId: existData.publicId,
              status: status,
            })
            .where(eq(mpThree.mp_id, Number(mp_id)));

          return res.status(200).json({
            success: true,
            message: "berhasil edit mpThree",
          });
        } catch (error) {
          return res.status(500).json({
            success: false,
            message: "gagall edit audio",
          });
        }
      }

      const audioUpload = await mpThreeUploader(req.file!.buffer);
      audioUrl = audioUpload.secure_url;
      public_id = audioUpload.public_id;

      await db
        .update(mpThree)
        .set({
          title: title,
          record: audioUrl,
          publicId: public_id,
          status: status,
        })
        .where(eq(mpThree.mp_id, Number(mp_id)));

      deleteUploaderAudio(isExist.publicId);

      return res.status(200).json({
        success: true,
        message: "berhasil edit mpThree",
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

export default new AudioManagement();
