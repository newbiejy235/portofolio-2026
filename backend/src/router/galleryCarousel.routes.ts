import { Router } from "express";
import GalleryCaraouselManagement from "../controller/galleryCaraousel.controller";
import { uploadImage } from "../middleware/imageUploader.middleware";

const router = Router();

router.post("/upload", uploadImage, GalleryCaraouselManagement.add);
router.get("/", GalleryCaraouselManagement.get);

export default router;
