import { useEffect } from "react";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useShallow } from "zustand/react/shallow";

export const useSyncVacancy = (id: string) => {
  const {
    currentVacancy,
    isLoadingCurrent,
    currentError,
    fetchVacancyById,
    clearCurrentVacancy,
  } = useVacancyStore(
    useShallow((state) => ({
      currentVacancy: state.currentVacancy,
      isLoadingCurrent: state.isLoadingCurrent,
      currentError: state.currentError,
      fetchVacancyById: state.fetchVacancyById,
      clearCurrentVacancy: state.clearCurrentVacancy,
    })),
  );

  useEffect(() => {
    if (!id) return;

    fetchVacancyById(Number(id));

    return () => clearCurrentVacancy();
  }, [id, fetchVacancyById, clearCurrentVacancy]);

  return { currentVacancy, isLoadingCurrent, currentError, fetchVacancyById };
};
