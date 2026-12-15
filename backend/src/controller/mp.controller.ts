import { db } from "../config/db";
import { Request, Response } from "express";
import { aboutMe, badges, mpThree } from "../config/schema";
import { eq } from "drizzle-orm";
import cloudinary from "../config/cloudinary";

export class AudioManagement {
  addAudio = async (req: Request, res: Response) => {
    
  };
}
