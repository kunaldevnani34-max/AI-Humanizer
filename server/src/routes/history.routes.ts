import { Router } from "express";
import { listHistory, removeHistoryItem } from "../controllers/history.controller";
import { requireAuth } from "../middlewares/auth.middleware";

const router = Router();

router.use(requireAuth);

router.get("/", listHistory);
router.delete("/:id", removeHistoryItem);

export default router;
