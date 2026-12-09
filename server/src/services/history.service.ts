import { prisma } from "../config/prisma";
import type { Intensity, Tone } from "../types/humanize.types";
import { AppError } from "../utils/appError";

export const createHistoryItem = async (params: {
  userId: number;
  originalText: string;
  humanizedText: string;
  tone: Tone;
  intensity: Intensity;
  wordCount: number;
}) => {
  return prisma.rewriteHistory.create({
    data: {
      userId: params.userId,
      originalText: params.originalText,
      humanizedText: params.humanizedText,
      tone: params.tone,
      intensity: params.intensity,
      wordCount: params.wordCount,
    },
  });
};

export const getUserHistory = async (userId: number, limit = 30) => {
  return prisma.rewriteHistory.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
};

export const deleteHistoryItem = async (id: number, userId: number) => {
  const item = await prisma.rewriteHistory.findUnique({
    where: { id },
  });

  if (!item) {
    throw new AppError("History item not found.", 404);
  }

  if (item.userId !== userId) {
    throw new AppError("You do not have permission to delete this item.", 403);
  }

  await prisma.rewriteHistory.delete({
    where: { id },
  });
};
