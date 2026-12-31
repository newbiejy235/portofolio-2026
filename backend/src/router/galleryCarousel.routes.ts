import { Router } from "express";
import GalleryCaraouselManagement from "../controller/galleryCaraousel.controller";
import { uploadImage } from "../middleware/imageUploader.middleware";

const router = Router();

router.post("/upload", uploadImage, GalleryCaraouselManagement.add);

export default router;
