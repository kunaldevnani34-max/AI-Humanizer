import type { NextFunction, Request, Response } from "express";
import { deleteHistoryItem, getUserHistory } from "../services/history.service";
import { AppError } from "../utils/appError";

export const listHistory = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: "Authentication required." });
      return;
    }
    const items = await getUserHistory(req.user.userId);
    res.status(200).json({ items });
  } catch (err) {
    next(err);
  }
};

export const removeHistoryItem = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: "Authentication required." });
      return;
    }

    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid history item ID.", 400);
    }

    await deleteHistoryItem(id, req.user.userId);
    res.status(200).json({ message: "History item deleted." });
  } catch (err) {
    next(err);
  }
};
