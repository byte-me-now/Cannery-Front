import { useVacancyStore } from "src/entities/vacancy/model/store.ts";

export const sortVacancies = () => {
  const { vacancies, sortField, sortDirection } = useVacancyStore.getState();

  if (sortField === "relevance") return vacancies;

  return [...vacancies].sort((a, b) => {
    let comparison = 0;

    if (sortField === "date") {
      comparison =
        new Date(a.postedAt).getTime() - new Date(b.postedAt).getTime();
    } else if (sortField === "alphabet") {
      comparison = a.title.localeCompare(b.title);
    }

    return sortDirection === "ASC" ? comparison : -comparison;
  });
};
