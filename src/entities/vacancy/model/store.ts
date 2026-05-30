import { create, type StateCreator } from "zustand";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import {
  fetchVacancyById,
  fetchVacancies,
  sortSet,
} from "src/entities/vacancy/model/actions";
import type {
  IVacancyState,
  IVacancies,
  IVacancy,
  SortField,
  IVacancySort,
  SortDirection,
} from "src/entities/vacancy/model/store.types.ts";

const initialState: IVacancies & IVacancy & IVacancySort = {
  vacancies: [],
  isLoadingList: false,
  listError: null,

  currentVacancy: null,
  isLoadingCurrent: false,
  currentError: null,

  sortField: "relevance" as SortField,
  sortDirection: "ASC" as SortDirection,
};

const vacancyStore: StateCreator<IVacancyState> = (set) => ({
  ...initialState,

  clearCurrentVacancy: () => set({ currentVacancy: null, currentError: null }),
  setVacancy: (vacancy: Vacancy) => set({ currentVacancy: vacancy }),

  fetchVacancies: () => fetchVacancies(set),
  fetchVacancyById: (id: number) => fetchVacancyById(set, id),

  setSortField: (field: SortField) => sortSet(set, field),
});

export const useVacancyStore = create<IVacancyState>(vacancyStore);
