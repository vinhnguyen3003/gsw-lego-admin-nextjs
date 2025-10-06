/* eslint-disable no-unused-vars */
export enum PROTECTED_ROUTES_ENUM {
  USER = "user",
  ORDER_MANAGEMENT = "orders-management",
  TAG = "tag",
  CONFIG_ITEM = "config-item",
}

export const PROTECTED_ROUTES: string[] = [
  PROTECTED_ROUTES_ENUM.USER,
  PROTECTED_ROUTES_ENUM.TAG,
  PROTECTED_ROUTES_ENUM.ORDER_MANAGEMENT,
  PROTECTED_ROUTES_ENUM.CONFIG_ITEM,
];
