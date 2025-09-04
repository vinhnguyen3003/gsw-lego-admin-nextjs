/* eslint-disable no-unused-vars */

export enum PAGE_NAMES {
  LOGIN = "login",
  DASHBOARD = "dashboard",
  USERS = "users",
}

export enum SETTING_DROPDOWN_ALLIAS {
  LOGOUT = "logout",
  CHANGE_PASSWORD = "change-password",
}

export interface UserSearchParams {
  limit?: number;
  total?: number;
  offset?: number;
  fromDate?: string;
  toDate?: string;
  keyword?: string;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface putResponse {}

export interface PaginatedResponse<T> {
  rows: T;
  limit: number;
  total: number;
  offset: number;
}
