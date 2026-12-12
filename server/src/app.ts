
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";

import {
  errorHandler,
  notFoundHandler,
} from "./middlewares/error.middleware";

import { apiLimiter } from "./middlewares/rateLimit.middleware";
import apiRoutes from "./routes";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "https://ai-humanizer-ten-lake.vercel.app",
  ...(process.env.CLIENT_URL || "").split(","),
]
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, !origin || allowedOrigins.includes(origin));
    },
    credentials: true,
  })
);

// Body and cookie middleware
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));

// Root test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Humanizer backend is running!",
  });
});

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    message: "AI Humanizer API is working!",
  });
});

// Main API routes
app.use("/api", apiLimiter, apiRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

export default app;
