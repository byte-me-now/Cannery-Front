import type { SortField } from "src/entities/vacancy/model/store.types.ts";
import type { VacancySetState } from "src/entities/vacancy/model/store.types.ts";

const sortSet = (set: VacancySetState, field: SortField) => {
  set((state) => {
    if (state.sortField === field) {
      return { sortDirection: state.sortDirection === "ASC" ? "DESC" : "ASC" };
    }
    return { sortField: field, sortDirection: "ASC" };
  });
};

export default sortSet;
