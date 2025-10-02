import { z } from "zod";

import { accountNameRegex } from "@/utils/regex";

import { validateDateOfBirth } from "./helpers/day";

export const editProfileFormSchema = z.object({
  firstName: z.string().trim().min(1, { message: "First name is required" }),
  lastName: z.string().trim().min(1, { message: "Last name is required" }),
  username: z
    .string()
    .trim()
    .min(1, { message: "Username is required" })
    .regex(accountNameRegex, {
      message: "Username must not contain spaces or special characters",
    }),
  email: z.email({ message: "Invalid email address" }),
  location: z.string().trim().min(1, { message: "Location is required" }),
  country: z.string().trim().min(1, { message: "Country is required" }),
  dateOfBirth: z
    .object({
      day: z.string().regex(/^\d+$/, "Day must be a number"),
      month: z.string().regex(/^\d+$/, "Month must be a number"),
      year: z.string().regex(/^\d+$/, "Year must be a number"),
    })
    .superRefine((val, ctx) => {
      validateDateOfBirth(val, ctx);
    }),
  label: z.string().trim().min(1, { message: "Label is required" }),
  city: z.string().trim().min(1, { message: "City is required" }),
});
