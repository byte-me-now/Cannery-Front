import { axiosInstance } from "src/shared/lib/axios/axiosInstance.ts";

export const loginRequest = async (email: string, password: string) => {
  return axiosInstance.post("/auth/login", { email, password });
};
