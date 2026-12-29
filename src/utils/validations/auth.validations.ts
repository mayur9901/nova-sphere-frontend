import { z } from "zod";

export const signupValidationSchema = z
  .object({
    name: z.string().trim().min(1, { message: "Name is required" }),
    username: z
      .string()
      .toLowerCase()
      .trim()
      .min(1, { message: "Username is required" })
      .transform((val) => val.replace(/\s+/g, "")),
    email: z
      .string()
      .toLowerCase()
      .trim()
      .pipe(z.email({ message: "Invalid email address" })),
    otp: z
      .string()
      .trim()
      .regex(/^\d{6}$/, { message: "OTP must be exactly 6 digits" }),
    password: z
      .string()
      .trim()
      .min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z
      .string()
      .trim()
      .min(6, { message: "Confirm Password must be at least 6 characters" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginValidationSchema = z.object({
  email: z
    .string()
    .toLowerCase()
    .trim()
    .pipe(z.email({ message: "Invalid email address" })),
  password: z
    .string()
    .trim()
    .min(6, { message: "Password must be at least 6 characters" }),
});

export const forgotPasswordSchema = z
  .object({
    email: z
      .string()
      .toLowerCase()
      .trim()
      .pipe(z.email({ message: "Invalid email address" })),
    newPassword: z
      .string()
      .trim()
      .min(6, { message: "New Password must be at least 6 characters" }),
    confirmPassword: z
      .string()
      .trim()
      .min(6, { message: "Confirm Password must be at least 6 characters" }),
    otp: z
      .string()
      .trim()
      .regex(/^\d{6}$/, { message: "OTP must be exactly 6 digits" }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Confirm Password must be same as New Password",
    path: ["confirmPassword"],
  });

export type ForgotPasswordType = z.infer<typeof forgotPasswordSchema>;
