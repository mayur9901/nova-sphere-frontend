import { z } from "zod";

export const messageValidationSchema = z.object({
  content: z.string().trim().optional(),
  chatId: z.string(),
});
