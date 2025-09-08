import { PAGE_NAMES } from "@/types/common";

export const STATIC_ASSETS_URL = `${process.env.NEXT_PUBLIC_STATIC_IMAGE_URL}/assets`;
export const STATIC_API_URL = process.env.NEXT_PUBLIC_STATIC_API_URL;
export const IS_PRODUCTION = process.env.NEXT_PUBLIC_ENV === "production";
export const IS_DEVELOPMENT = process.env.NEXT_PUBLIC_ENV === "development";
export const STATIC_ALI_OSS_DOMAIN =
  process.env.NEXT_PUBLIC_STATIC_ALI_OSS_DOMAIN || "";

export const PAGE_LINKS = {
  [PAGE_NAMES.LOGIN]: "login",
  [PAGE_NAMES.DASHBOARD]: "dashboard",
  [PAGE_NAMES.USERS]: "user",
};

export const PAGE_TITLES = {
  [PAGE_LINKS[PAGE_NAMES.LOGIN]]: "Login",
  [PAGE_LINKS[PAGE_NAMES.DASHBOARD]]: "Dashboard",
  [PAGE_LINKS[PAGE_NAMES.USERS]]: "Users",
};

export const MEDIA_QUERY = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
  "3XL": 1920,
};

export const BREAKPOINT = {
  MOBILE: "mobile",
  TABLET: "tablet",
  DESKTOP: "desktop",
};

export const DEFAULT_PAGINATION_RESPONSE = {
  rows: [],
  limit: 0,
  offset: 0,
  total: 0,
};

export const DEFAULT_PAGINATION_LIMIT = 10;
export const DEFAULT_PAGINATION_OFFSET = 0;
