import { z } from "zod";

export const characterPartSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  tagId: z.string().min(1, "Tag is required"),
  i18n: z.object({
    en: z.string().trim().min(1),
    // vi: z.string().trim().min(1),
  }),
});
