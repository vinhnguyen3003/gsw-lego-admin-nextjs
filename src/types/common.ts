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

export enum SORT_DIRECTIONS {
  ASC = "createdAt",
  DESC = "-createdAt",
}

export interface TableSearchParams {
  limit?: number;
  total?: number;
  offset?: number;
  fromDate?: string;
  toDate?: string;
  keyword?: string;
  sort?: SORT_DIRECTIONS;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface putResponse {}

export interface PaginatedResponse<T> {
  rows: T;
  limit: number;
  total: number;
  offset: number;
}

export interface DefaultTableParams {
  limit: number;
  offset: number;
  sort: SORT_DIRECTIONS;
  fromDate: string;
  toDate: string;
}
