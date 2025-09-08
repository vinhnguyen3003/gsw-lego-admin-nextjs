import { z } from "zod";

import { alphanumericRegex } from "@/utils/regex";

export const addItemSchema = z.object({
  name: z.string().trim().min(1).regex(alphanumericRegex, {
    message: "Name of item must not contain spaces or special characters",
  }),
  categoryId: z
    .string()
    .length(24, "categoryId must be longer than or equal to 24 characters"),
  tagIds: z.array(
    z.string().length(24, "each value in tagIds must be a string"),
  ),
  image: z.object({
    thumbnail: z.string().trim().min(1),
    display: z.string().trim().min(1),
  }),
  i18n: z.object({
    en: z.string().trim().min(1),
    vi: z.string().trim().min(1),
  }),
});
