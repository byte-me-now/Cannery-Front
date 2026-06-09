import axios, { type AxiosError } from "axios";
import type {
  ApiError,
  ApiErrorResponse,
} from "src/entities/vacancy/api/types.ts";
import { API_URL } from "src/shared/config/env.ts";
import i18n from "src/shared/i18n/index.ts";

export const axiosInstance = axios.create({
  baseURL: API_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const locale = i18n.language;
  config.headers["Accept-Language"] = locale;
  return config;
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
