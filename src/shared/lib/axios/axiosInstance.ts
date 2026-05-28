import axios, { type AxiosError } from "axios";
import type {
  ApiError,
  ApiErrorResponse,
} from "src/entities/vacancy/api/types.ts";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>): Promise<never> => {
    if (error.response?.data?.error) {
      return Promise.reject({
        code: error.response.data.error.code,
        message: error.response.data.error.message,
      } satisfies ApiError);
    }

    return Promise.reject({
      code: "NETWORK_ERROR",
      message: error.message || "Network error occurred",
    } satisfies ApiError);
  },
);
