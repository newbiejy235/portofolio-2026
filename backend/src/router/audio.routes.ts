import { Router } from "express";
import  AudioManagement  from "../controller/mp.controller";
import { uploadMpThree } from "../middleware/mpThree.middleware";

const router = Router()

router.post("/upload", uploadMpThree, AudioManagement.addAudio)
router.get("/", uploadMpThree, AudioManagement.getAudio)
router.patch("/edit/:mp_id", uploadMpThree, AudioManagement.editAudio)

export default router