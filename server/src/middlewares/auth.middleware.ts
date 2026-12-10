import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { AuthTokenPayload } from "../types/auth.types";

const getJwtSecret = (): string => {
  return process.env.JWT_SECRET || "dev_fallback_secret_change_me";
};

const extractToken = (req: Request): string | null => {
  // Prefer the token from the current login request. A stale cookie from an
  // earlier session must not override a fresh Bearer token from localStorage.
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const bearerToken = authHeader.slice(7).trim();
    if (bearerToken) return bearerToken;
  }

  const cookieToken = req.cookies?.token as string | undefined;
  return cookieToken || null;
};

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
