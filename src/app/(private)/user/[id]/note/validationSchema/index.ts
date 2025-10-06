import { z } from "zod";

export const noteFormPayloadSchema = z.object({
  note: z.string().trim().min(1, { message: "Note is required" }),
});
