import { z } from "zod";

export const messageValidationSchema = z.object({
  content: z.string().trim().min(1),
  chatId: z.string(),
  type: z.enum(["text", "file"]),
});
