import z from "zod";

import { usernameRegex } from "@/utils/regex";

export const BanAcccountFormSchema = z.object({
  username: z.string().trim().min(1).regex(usernameRegex, {
    message: "Username must not contain spaces or special characters",
  }),
  email: z.email({ message: "Invalid email address" }),
});
