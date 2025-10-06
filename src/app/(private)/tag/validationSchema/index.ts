import { z } from "zod";

export const tagFormSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  i18n: z.object({
    en: z.string().min(1, "English name is required"),
    // vi: z.string().min(1, "Vietnamese name is required"),
  }),
});
