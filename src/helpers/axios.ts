import { isAxiosError } from "axios";

import { ApiError } from "@/types/api";

export const handleAxiosError = (error: unknown) => {
  if (!isAxiosError(error)) return "Unexpected error";

  const { message } = error as ApiError;

  return message;
};
