import type { Vacancies } from "src/entities/vacancy/model/types.ts";
import type {
  SortDirection,
  SortField,
} from "src/entities/vacancy/model/store.types.ts";

interface ISortVacancies {
  vacancies: Vacancies[];
  sortField: SortField;
  sortDirection: SortDirection;
}

export const sortVacancies = ({
  vacancies,
  sortField,
  sortDirection,
}: ISortVacancies) => {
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
