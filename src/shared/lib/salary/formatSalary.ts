import type { Vacancies, Vacancy } from "src/entities/vacancy/model/types.ts";
import i18n from "src/shared/i18n/index.ts";

export const formatSalary = (
  vacancy: Vacancy | Vacancies,
  language: string,
) => {
  if (!vacancy.salaryMax && !vacancy.salaryMin)
    return i18n.t("common.salary-negotiable");

  const salaryMinFormat = new Intl.NumberFormat(language).format(
    Number(vacancy.salaryMin),
  );

  const salaryMaxFormat = new Intl.NumberFormat(language).format(
    Number(vacancy.salaryMax),
  );
  return `${salaryMinFormat} - ${salaryMaxFormat} ₴`;
};
