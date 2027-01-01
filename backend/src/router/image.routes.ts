import { Router } from "express";
import ImageManagement from "../controller/image.controller";
import { uploadImage } from "../middleware/imageUploader.middleware";

const router = Router();

router.post("/upload", uploadImage, ImageManagement.addImage);
router.get("/", uploadImage, ImageManagement.getImage);
router.patch("/edit/:about_id", uploadImage, ImageManagement.editImages);

export default router;
