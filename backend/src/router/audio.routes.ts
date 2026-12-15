import { Router } from "express";
import  AudioManagement  from "../controller/mp.controller";
import { uploadMpThree } from "../middleware/mpThree.middleware";

const router = Router()

router.post("/upload", uploadMpThree, AudioManagement.addAudio)

export default router