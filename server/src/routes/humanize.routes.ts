import { Router } from "express";
import { humanizeText } from "../controllers/humanize.controller";
import { optionalAuth } from "../middlewares/auth.middleware";
import { aiLimiter } from "../middlewares/rateLimit.middleware";
import { validateBody } from "../middlewares/validate.middleware";
import { humanizeSchema } from "../validators/humanize.validator";

const router = Router();

router.post("/", optionalAuth, aiLimiter, validateBody(humanizeSchema), humanizeText);

export default router;
