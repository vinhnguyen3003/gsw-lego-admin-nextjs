export interface ErrorResponse {
  success: false;
  message: string;
  code: string;
  httpCode: number;
}

export interface SuccessResponse<T> {
  success: true;
  data: T;
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;
