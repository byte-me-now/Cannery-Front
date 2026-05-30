import { axiosInstance } from "src/shared/lib/axios/axiosInstance.ts";
import type { VacancyDTO } from "src/entities/vacancy/model/types.ts";
import { mapVacancyDTOToVacancy } from "src/entities/vacancy/model/mapper.ts";

const getVacancyById = async (id: number) => {
  const { data } = await axiosInstance.get<VacancyDTO>(`/vacancies/${id}`);
  return mapVacancyDTOToVacancy(data);
};

export default getVacancyById;
