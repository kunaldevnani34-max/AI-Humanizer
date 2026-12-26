import type { CookieOptions, NextFunction, Request, Response } from "express";
import { getUserById, loginUser, registerUser } from "../services/auth.service";
import type { LoginInput, RegisterInput } from "../validators/auth.validator";

const isLocalDevelopment = process.env.NODE_ENV === "development";

const AUTH_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  secure: !isLocalDevelopment,
  sameSite: isLocalDevelopment ? "lax" : "none",
  ...(!isLocalDevelopment ? { partitioned: true } : {}),
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

export const register = async (
  req: Request<Record<string, never>, unknown, RegisterInput>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { user, token } = await registerUser(req.body);
    res.cookie("token", token, AUTH_COOKIE_OPTIONS);
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
};

export const login = async (
  req: Request<Record<string, never>, unknown, LoginInput>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { user, token } = await loginUser(req.body);
    res.cookie("token", token, AUTH_COOKIE_OPTIONS);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};

export const logout = (_req: Request, res: Response): void => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: !isLocalDevelopment,
    sameSite: isLocalDevelopment ? "lax" : "none",
    ...(!isLocalDevelopment ? { partitioned: true } : {}),
  });
  res.status(200).json({ message: "Signed out successfully." });
};

export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: "Not authenticated." });
      return;
    }
    const user = await getUserById(req.user.userId);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};
