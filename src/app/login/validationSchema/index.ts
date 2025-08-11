import { z } from "zod";

import { usernameRegex } from "@/utils/regex";

export const userFormSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, { message: "Username is required" })
    .regex(usernameRegex, {
      message: "Username must not contain spaces or special characters",
    }),
  password: z
    .string()
    .trim()
    .min(1, { message: "Password is required" })
    .regex(usernameRegex, {
      message: "Username must not contain spaces or special characters",
    }),
});
