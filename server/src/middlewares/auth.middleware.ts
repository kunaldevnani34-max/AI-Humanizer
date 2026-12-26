import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { getJwtSecret } from "../config/jwt";
import type { AuthTokenPayload } from "../types/auth.types";

const extractToken = (req: Request): string | null =>
  (req.cookies?.token as string | undefined) || null;

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const token = extractToken(req);

  if (!token) {
    console.log('❌ requireAuth: No token found');
    res.status(401).json({ error: "Authentication required. Please sign in." });
    return;
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
    req.user = decoded;
    console.log('✅ requireAuth: Token valid for user', decoded.userId);
    next();
  } catch (err) {
    console.log('❌ requireAuth: Token verification failed', err);
    res.status(401).json({ error: "Invalid or expired session. Please sign in again." });
  }
};

export const optionalAuth = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const token = extractToken(req);
  if (!token) {
    next();
    return;
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
    req.user = decoded;
  } catch {
    // Invalid/expired token on optional route simply treats user as guest
  }

  next();
};
