import { Router } from "express";
import BadgesManage from "../controller/badges.controller";

const router = Router();

router.get("/", BadgesManage.getBadges);
router.post("/upload", BadgesManage.addBadges);
router.patch("/edit/:badges_id", BadgesManage.editBadges);
router.delete("/delete//:badges_id", BadgesManage.deleteBadges);

export default router;
