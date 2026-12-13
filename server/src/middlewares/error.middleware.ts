import type { NextFunction, Request, Response } from "express";
import { AiServiceError } from "../services/ai.service";
import { AppError } from "../utils/appError";

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof SyntaxError && "status" in err && err.status === 400) {
    res.status(400).json({ error: "Invalid JSON payload." });
    return;
  }

  if (err instanceof AppError || err instanceof AiServiceError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  // Handle Prisma connection errors cleanly if PostgreSQL isn't started yet
  const prismaCode =
    err && typeof err === "object" && "code" in err
      ? String((err as { code?: unknown }).code)
      : "";
  if (
    err instanceof Error &&
    (err.name === "PrismaClientInitializationError" ||
      ["P1000", "P1001", "P1002", "P1017"].includes(prismaCode) ||
      err.message.includes("Can't reach database server") ||
      err.message.includes("DATABASE_URL"))
  ) {
    console.error("Database error:", err.message);
    res.status(503).json({
      error: "Database is unavailable. Check DATABASE_URL in server/.env and ensure PostgreSQL is running.",
    });
    return;
  }

  console.error("Unhandled server error:", err);
  res.status(500).json({
    error: "Internal server error.",
  });
};
