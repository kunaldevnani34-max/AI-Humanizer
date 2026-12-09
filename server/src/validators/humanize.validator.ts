import { z } from "zod";

export const humanizeSchema = z.object({
  text: z
    .string({ message: "Text must be a string." })
    .trim()
    .min(3, "Please enter at least 3 characters.")
    .max(5000, "Text cannot exceed 5,000 characters."),
  tone: z.enum(["casual", "formal", "conversational", "academic"], {
    message: "Tone must be casual, formal, conversational, or academic.",
  }),
  intensity: z.union([z.literal(1), z.literal(2), z.literal(3)], {
    message: "Intensity must be 1 (Light), 2 (Medium), or 3 (Strong).",
  }),
});

export type ValidatedHumanizeInput = z.infer<typeof humanizeSchema>;
