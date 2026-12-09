import { Router, type Request, type Response } from "express";
import authRoutes from "./auth.routes";
import historyRoutes from "./history.routes";
import humanizeRoutes from "./humanize.routes";

const router = Router();

router.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    phase: 4,
    timestamp: new Date().toISOString(),
  });
});

router.use("/auth", authRoutes);
router.use("/humanize", humanizeRoutes);
router.use("/history", historyRoutes);

export default router;
