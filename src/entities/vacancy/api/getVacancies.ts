import { axiosInstance } from "src/shared/lib/axios/axiosInstance.ts";
import type { VacancyDTO } from "src/entities/vacancy/model/types.ts";
import { mapVacancyDTOToVacancy } from "src/entities/vacancy/model/mapper.ts";

const getVacancies = async () => {
  const { data } = await axiosInstance.get<VacancyDTO[]>("/vacancies");
  return data.map(mapVacancyDTOToVacancy);
};

export default getVacancies();
