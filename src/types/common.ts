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

export interface SearchParamsPayload {
  limit?: number;
  total?: number;
  offset?: number;
  fromDate?: string;
  toDate?: string;
  keyword?: string;
}
