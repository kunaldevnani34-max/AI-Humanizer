import { Router } from "express";
import { humanizeText } from "../controllers/humanize.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { aiLimiter } from "../middlewares/rateLimit.middleware";
import { validateBody } from "../middlewares/validate.middleware";
import { humanizeSchema } from "../validators/humanize.validator";

const router = Router();

// Changed from optionalAuth to requireAuth - users must be logged in to humanize
router.post("/", requireAuth, aiLimiter, validateBody(humanizeSchema), humanizeText);

export default router;
