import axios, { AxiosError } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.error("Не авторизован");
      }

      if (status === 500) {
        console.error("Ошибка сервера");
      }
    } else {
      console.error("Сервер не отвечает или сетевая ошибка");
    }

    return Promise.reject(error);
  },
);

export default api;
