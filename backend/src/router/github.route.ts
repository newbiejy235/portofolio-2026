import { Router } from "express";
import { getContributions } from "../controller/github.controller";
const router = Router();

router.get("/contributions", getContributions);

export default router;
