import { axiosInstance } from "src/shared/lib/axios/axiosInstance.ts";
import type { Vacancies } from "src/entities/vacancy/model/types.ts";

const getVacancies = async () => {
  const { data } = await axiosInstance.get<Vacancies[]>("/vacancies");
  return data;
};

export default getVacancies;
