import { create, type StateCreator, type StoreApi } from "zustand";
import type { Vacancy, Vacancies } from "src/entities/vacancy/model/types.ts";
import type { ApiError } from "src/entities/vacancy/api/types.ts";
import {
  fetchVacancyById,
  fetchVacancies,
} from "src/entities/vacancy/model/actions";

export type VacancySetState = StoreApi<IVacancyState>["setState"];

interface IVacancies {
  vacancies: Vacancies[];
  isLoadingList: boolean;
  listError: ApiError | null;
}

interface IVacancy {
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

export interface IVacancyState extends IVacancies, IVacancy, IActions {}

const initialState: IVacancies & IVacancy = {
  vacancies: [],
  isLoadingList: false,
  listError: null,

  currentVacancy: null,
  isLoadingCurrent: false,
  currentError: null,
};

const vacancyStore: StateCreator<IVacancyState> = (set) => ({
  ...initialState,

  clearCurrentVacancy: () => set({ currentVacancy: null, currentError: null }),
  setVacancy: (vacancy: Vacancy) => set({ currentVacancy: vacancy }),

  fetchVacancies: () => fetchVacancies(set),
  fetchVacancyById: (id: number) => fetchVacancyById(set, id),
});

export const useVacancyStore = create<IVacancyState>(vacancyStore);
