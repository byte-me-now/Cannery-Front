import type { Vacancy, VacancyDTO } from "src/entities/vacancy/model/types.ts";
import { formatDate } from "src/shared/lib/date/formatDate.ts";

export const mapVacancyDTOToVacancy = (dto: VacancyDTO): Vacancy => {
  return {
    id: String(dto.id),
    title: dto.title,
    category: dto.department,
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
