import { z } from "zod";

import { commaRegex, emailRegex, usernameRegex } from "@/utils/regex";

export const useFormBasicInfoSchema = z.object({
  lastName: z
    .string()
    .trim()
    .min(1, { message: "Last name is required" })
    .regex(usernameRegex, {
      message: "Last name must not contain spaces or special characters",
    }),
  firstName: z
    .string()
    .trim()
    .min(1, { message: "First name is required" })
    .regex(usernameRegex, {
      message: "First name must not contain spaces or special characters",
    }),
  username: z
    .string()
    .trim()
    .min(1, { message: "Username is required" })
    .regex(usernameRegex, {
      message: "Username must not contain spaces or special characters",
    }),
  email: z
    .string()
    .trim()
    .min(3, { message: "Email is required" })
    .regex(emailRegex, {
      message:
        "Please enter a valid email address without spaces or invalid characters",
    }),
  location: z
    .string()
    .trim()
    .min(3, { message: "Address is required" })
    .regex(commaRegex, {
      message: "Please enter a valid address invalid characters",
    }),
});
