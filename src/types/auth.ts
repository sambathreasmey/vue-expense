export interface LoginResponse {
  code: number;
  message: string;
  data: {
    id: number;
    username: string;
    full_name: string;
  };
}

export interface ApiError {
  message: string;
}