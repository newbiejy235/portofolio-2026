import { Router } from "express";
import { uploadProjectFiles } from "../middleware/project.middleware";
import projectController from "../controller/project.controller";

const router = Router();

router.post("/upload", uploadProjectFiles, projectController.addProject);
router.get("/", projectController.getProject);

export default router;
