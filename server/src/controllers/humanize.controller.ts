import type { NextFunction, Request, Response } from "express";
import { humanizeWithGemini } from "../services/ai.service";
import { createHistoryItem } from "../services/history.service";
import type { HumanizeRequestBody, HumanizeResponse } from "../types/humanize.types";

export const humanizeText = async (
  req: Request<
    Record<string, never>,
    HumanizeResponse | { error: string },
    HumanizeRequestBody
  >,
  res: Response<HumanizeResponse | { error: string }>,
  next: NextFunction
): Promise<void> => {
  try {
    const { text, tone, intensity } = req.body;

    const humanizedText = await humanizeWithGemini({
      text,
      tone,
      intensity,
    });

    const wordCount = humanizedText.split(/\s+/).filter(Boolean).length;

    let saved = false;
    let historyId: number | undefined;

    if (req.user) {
      const record = await createHistoryItem({
        userId: req.user.userId,
        originalText: text,
        humanizedText,
        tone,
        intensity,
        wordCount,
      });
      saved = true;
      historyId = record.id;
    }

    res.status(200).json({
      humanizedText,
      tone,
      intensity,
      wordCount,
      mode: "gemini",
      saved,
      historyId,
    });
  } catch (err) {
    next(err);
  }
};
