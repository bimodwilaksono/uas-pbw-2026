export type HTTPStatusCode = number;

export type ApiResponse<T = any> = {
  message: string;
  status: HTTPStatusCode;
  result: T | null;
};
