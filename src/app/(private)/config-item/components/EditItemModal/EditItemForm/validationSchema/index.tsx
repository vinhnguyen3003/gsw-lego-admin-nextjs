import z from "zod";

import {
  PART_CATEGORIES,
  PART_SELECTION,
} from "@/app/(private)/config-item/constants";
import { alphanumericRegex } from "@/utils/regex";

export const editItemSchema = z.object({
  name: z.string().trim().min(1).regex(alphanumericRegex, {
    message: "Name of item must not contain spaces or special characters",
  }),
  part: z.enum([
    PART_SELECTION.BODIES,
    PART_SELECTION.HEADS,
    PART_SELECTION.LEGS,
  ]),
  category: z.enum([PART_CATEGORIES.CASUAL, PART_CATEGORIES.UNCASUAL]),
});
