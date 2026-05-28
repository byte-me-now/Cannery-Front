import { useEffect } from "react";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { mockVacancies } from "src/entities/vacancy/api/mock.ts";

export const useSyncVacancy = (id?: string) => {
  const vacancy = mockVacancies.find((vacancy) => vacancy.id === id);

  const { setVacancy, clearVacancy } = useVacancyStore();

  useEffect(() => {
    if (vacancy) setVacancy(vacancy);
    else clearVacancy();

    return () => clearVacancy();
  }, [vacancy, setVacancy, clearVacancy]);

  return vacancy;
};
