import z from "zod";

import { usernameRegex } from "@/utils/regex";

export const banAccountFormSchema = z.object({
  username: z.string().trim().min(1).regex(usernameRegex, {
    message: "Username must not contain spaces or special characters",
  }),
  email: z.email({ message: "Invalid email address" }),
  isBanAccount: z.boolean(),
});
