import { Router } from "express";
import GalleryManagement from "../controller/gallery.controller";
import { Galleryvalidation } from "../middleware/gallery.middleware";

const router = Router();

router.post("/upload", Galleryvalidation, GalleryManagement.add);
router.get("/", GalleryManagement.get);

export default router;
