import { PAGE_NAMES } from "@/types/common";

import { PAGE_LINKS } from "./common";

export const ACCESS_TOKEN = "admin_jwt";

export const PROTECTED_ROUTES = [
  PAGE_LINKS[PAGE_NAMES.DASHBOARD],
  PAGE_LINKS[PAGE_NAMES.USERS],
];
export const PUBLIC_ROUTES = [PAGE_LINKS[PAGE_NAMES.LOGIN]];
