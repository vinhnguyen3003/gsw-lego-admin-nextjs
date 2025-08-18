import { z } from "zod";

import { alphanumericRegex } from "@/utils/regex";

import { validateDateOfBirth } from "./helpers/day";

export const editProfileFormSchema = z.object({
  firstName: z.string().trim().min(1, { message: "First name is required" }),
  lastName: z.string().trim().min(1, { message: "Last name is required" }),
  username: z
    .string()
    .trim()
    .min(1, { message: "Username is required" })
    .regex(alphanumericRegex, {
      message: "Username must not contain spaces or special characters",
    }),
  email: z.email({ message: "Invalid email address" }),
  location: z.string().trim().min(1, { message: "location is required" }),
  // country: z.string().trim().min(1, { message: "country is required" }),
  dateOfBirth: z
    .object({
      day: z.string().regex(/^\d+$/, "Ngày phải là số"),
      month: z.string().regex(/^\d+$/, "Tháng phải là số"),
      year: z.string().regex(/^\d+$/, "Năm phải là số"),
    })
    .superRefine((val, ctx) => {
      validateDateOfBirth(val, ctx);
    }),
});
