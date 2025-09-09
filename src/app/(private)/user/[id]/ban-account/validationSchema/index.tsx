import z from "zod";

export const banAccountFormSchema = z.object({
  username: z.string().trim().min(1),
  email: z.email({ message: "Invalid email address" }),
  isBanAccount: z.boolean(),
});
