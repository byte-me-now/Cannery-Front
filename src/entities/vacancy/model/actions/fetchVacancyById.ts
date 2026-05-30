import type { VacancySetState } from "src/entities/vacancy/model/store.types.ts";
import { getVacancyById } from "src/entities/vacancy/api";
import type { ApiError } from "src/entities/vacancy/api/types.ts";
import { mockVacancies } from "src/entities/vacancy/api/mock.ts";
import { USE_MOCKS } from "src/shared/config/env.ts";

const fetchVacancyById = async (set: VacancySetState, id: number) => {
  set({ isLoadingCurrent: true, currentError: null });
  try {
    if (USE_MOCKS) {
      await new Promise((r) => setTimeout(r, 500));
      const found = mockVacancies.find((vacancy) => vacancy.id === id);

      if (!found) {
        set({
          currentError: { code: "NOT_FOUND", message: "Vacancy not found" },
        });
        return;
      }

      set({ currentVacancy: found });
    } else {
      const vacancy = await getVacancyById(id);

      set({ currentVacancy: vacancy });
    }
  } catch (error) {
    set({ currentError: error as ApiError });
  } finally {
    set({ isLoadingCurrent: false });
  }
};

export default fetchVacancyById;
