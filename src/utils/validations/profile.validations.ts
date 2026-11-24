import { z } from "zod";

export const editProfileValidationSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }),
  username: z
    .string()
    .toLowerCase()
    .trim()
    .min(1, { message: "Username is required" })
    .transform((val) => val.replace(/\s+/g, "")),
});

export const changePasswordValidationSchema = z
  .object({
    currentPassword: z
      .string()
      .trim()
      .min(6, { message: "Current Password must be at least 6 characters" }),
    newPassword: z
      .string()
      .trim()
      .min(6, { message: "New Password must be at least 6 characters" }),
    confirmPassword: z
      .string()
      .trim()
      .min(6, { message: "Confirm Password must be at least 6 characters" }),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New Password must not be same as Current Password",
    path: ["newPassword"],
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Confirm Password must be same as New Password",
    path: ["confirmPassword"],
  });
