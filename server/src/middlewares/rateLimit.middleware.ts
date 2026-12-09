import rateLimit from "express-rate-limit";

// General limiter for all /api/* endpoints
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many requests from this IP. Please try again in a few minutes.",
  },
});

// Strict limiter specifically for expensive AI calls (/api/humanize)
export const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Rate limit reached (10 rewrites/min). Please wait a moment before trying again.",
  },
});
