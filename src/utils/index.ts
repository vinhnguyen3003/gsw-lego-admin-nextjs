import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const generateUUID = () => {
  const timestamp = Date.now().toString(36);
  const randomValues = Array.from({ length: 5 }, () =>
    Math.floor(Math.random() * 36).toString(36),
  ).join("");
  const uniquePart = Math.random().toString(36).substring(2, 8);
  return `id-${timestamp}-${randomValues}-${uniquePart}`;
};
