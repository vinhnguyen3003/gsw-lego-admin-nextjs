import { z } from "zod";

import { alphanumericRegex } from "@/utils/regex";

export const editItemSchema = z.object({
  name: z.string().trim().min(1).regex(alphanumericRegex, {
    message: "Name of item must not contain spaces or special characters",
  }),
  category: z.string().min(1),
  tag: z.string().min(1),
});
