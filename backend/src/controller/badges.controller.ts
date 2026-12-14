import { db } from "../config/db.js";
import { Request, Response } from "express";
import { aboutMe, badges, mpThree } from "../config/schema.js";
import { eq } from "drizzle-orm";

export class BadgesManage {
  addBadges = async (req: Request, res: Response) => {
    try {
      const { logo, description, color } = req.body;
      const [isExist] = await db
        .select()
        .from(badges)
        .where(eq(badges.description, description))
        .limit(1);

      if (isExist) {
        return res.status(409).json({
          success: false,
          message: "badges sudah ada",
          data: isExist,
        });
      }

      const add = await db.insert(badges).values({
        logo: logo,
        description: description,
        color: `#${color}`,
      });

      return res.status(201).json({
        success: true,
        message: "berhasil membuat badges",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };

  getBadges = async (req: Request, res: Response) => {
    try {
      const dataBadges = await db
        .select()
        .from(badges)
        .where(eq(badges.status, "active"));
      if (dataBadges.length == 0) {
        return res.status(404).json({
          success: false,
          message: "badges masih kosong",
        });
      }

      return res.status(200).json({
        success: true,
        message: "berhasil mendapatkan data badges",
        data: dataBadges,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };

  deleteBadges = async (req: Request, res: Response) => {
    try {
      const { badges_id } = req.params;
      const isExist = await db
        .select()
        .from(badges)
        .where(eq(badges.badges_id, Number(badges_id)))
        .limit(1);

      if (isExist.length == 0) {
        return res.status(404).json({
          success: false,
          message: "badges tidak ditemukan",
        });
      }

      await db
        .update(badges)
        .set({
          status: "inActive",
        })
        .where(eq(badges.badges_id, Number(badges_id)));

      return res.status(200).json({
        success: true,
        message: "berhasil nonaktif badges",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  };

  editBadges = async (req: Request, res: Response) => {
    try {
      const { badges_id } = req.params;
      const { color, description, logo, status } = req.body;
      const isExist = await db
        .select()
        .from(badges)
        .where(eq(badges.badges_id, Number(badges_id)))
        .limit(1);

      if (isExist.length == 0) {
        return res.status(404).json({
          success: false,
          message: "badges tidak ditemukan",
        });
      }

      await db
        .update(badges)
        .set({
          color: color,
          description: description,
          logo: logo,
          status: status,
        })
        .where(eq(badges.badges_id, Number(badges_id)));

      return res.status(200).json({
        success: true,
        message: "berhasil edit badges",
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

export default new BadgesManage();
