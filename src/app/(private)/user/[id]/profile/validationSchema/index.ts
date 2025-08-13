import { z } from "zod";

import { alphanumericRegex } from "@/utils/regex";

export const editProfileFormSchema = z.object({
  firstName: z.string().trim().min(1, { message: "First name is required" }),
  lastName: z.string().trim().min(1, { message: "Last name is required" }),
  dateOfBirth: z
    .string()
    .trim()
    .min(1, { message: "Date of birth is required" }),
  username: z
    .string()
    .trim()
    .min(1, { message: "Username is required" })
    .regex(alphanumericRegex, {
      message: "Username must not contain spaces or special characters",
    }),
  email: z.email({ message: "Invalid email address" }),
  location: z.string().trim().min(1, { message: "location is required" }),
  country: z.string().trim().min(1, { message: "country is required" }),
});
