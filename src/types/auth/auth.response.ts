import { SystemUserType } from "./auth.type";

export interface AuthResponse {
  access_token: string;
  systemUser: SystemUserType;
}
