import type { StoreApi } from "zustand";
import type { Vacancies, Vacancy } from "src/entities/vacancy/model/types.ts";
import type { ApiError } from "src/entities/vacancy/api/types.ts";

export type VacancySetState = StoreApi<IVacancyState>["setState"];
export type SortField = "relevance" | "date" | "alphabet";
export type SortDirection = "ASC" | "DESC";

export interface IVacancies {
  vacancies: Vacancies[];
  isLoadingList: boolean;
  listError: ApiError | null;
}

export interface IVacancy {
  currentVacancy: Vacancy | null;
  isLoadingCurrent: boolean;
  currentError: ApiError | null;
}

interface IActions {
  fetchVacancies: () => Promise<void>;
  fetchVacancyById: (id: number) => Promise<void>;
  clearCurrentVacancy: () => void;
  setVacancy: (vacancy: Vacancy) => void;
}

export interface IVacancySort {
  sortField: SortField;
  sortDirection: SortDirection;
}

interface IVacancySortActions {
  setSortField: (field: SortField) => void;
}

export interface IVacancyState
  extends IVacancies, IVacancy, IActions, IVacancySort, IVacancySortActions {}
