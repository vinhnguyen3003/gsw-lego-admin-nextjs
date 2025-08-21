import { z } from "zod";

import { CATEGORY_VALUE, TAG_VALUE } from "@/constants/item";
import { CATEGORY_NAME, TAG_NAME } from "@/types/item";
import { alphanumericRegex } from "@/utils/regex";

export const editItemSchema = z.object({
  name: z.string().trim().min(1).regex(alphanumericRegex, {
    message: "Name of item must not contain spaces or special characters",
  }),
  category: z.enum([
    CATEGORY_VALUE[CATEGORY_NAME.BODIES],
    CATEGORY_VALUE[CATEGORY_NAME.HEADS],
    CATEGORY_VALUE[CATEGORY_NAME.LEGS],
  ]),
  tag: z.enum([TAG_VALUE[TAG_NAME.CASUAL], TAG_VALUE[TAG_NAME.UNCASUAL]]),
});
