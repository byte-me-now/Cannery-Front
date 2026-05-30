import { getVacancies } from "src/entities/vacancy/api";
import type { ApiError } from "src/entities/vacancy/api/types.ts";
import type { VacancySetState } from "src/entities/vacancy/model/store.types.ts";
import { mockVacancies } from "src/entities/vacancy/api/mock.ts";
import { USE_MOCKS } from "src/shared/config/env.ts";

const fetchVacancies = async (set: VacancySetState) => {
  set({ isLoadingList: true, listError: null });
  try {
    if (USE_MOCKS) {
      await new Promise((r) => setTimeout(r, 500));
      set({ vacancies: mockVacancies });
    } else {
      const vacancies = await getVacancies();
      set({ vacancies });
    }
  } catch (error) {
    set({ listError: error as ApiError });
  } finally {
    set({ isLoadingList: false });
  }
};

export default fetchVacancies;
