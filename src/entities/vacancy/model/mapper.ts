import type {
  Vacancies,
  VacanciesDTO,
  Vacancy,
  VacancyDTO,
} from "src/entities/vacancy/model/types.ts";
import { formatDate } from "src/shared/lib/date/formatDate.ts";

export const mapVacancyDTOToVacancy = (dto: VacancyDTO): Vacancy => {
  return {
    id: dto.id,
    title: dto.title,
    department: dto.department,
    location: dto.location,
    employmentType: dto.employmentType,
    fullDescription: {
      about: dto.about,
      responsibilities: dto.responsibilities,
      requirements: dto.requirements,
      weOffer: dto.offers,
    },
    postedAt: formatDate(dto.postedAt),
  };
};

export const mapVacanciesDTOtoVacancies = (dto: VacanciesDTO): Vacancies => {
  return {
    id: dto.id,
    title: dto.title,
    department: dto.department,
    location: dto.location,
  };
};
