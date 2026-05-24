import { create } from "zustand";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";

interface VacancyState {
  vacancy: Vacancy | null;
  setVacancy: (vacancy: Vacancy) => void;
  clearVacancy: () => void;
}

export const useVacancyStore = create<VacancyState>((set) => ({
  vacancy: null,
  setVacancy: (vacancy) => set({ vacancy }),
  clearVacancy: () => set({ vacancy: null }),
}));
