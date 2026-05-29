// import { mockVacancies } from "src/entities/vacancy/api/mock.ts";
import VacancyCard from "src/entities/vacancy/ui/VacancyCard.tsx";
import VacancyCardSkeleton from "src/entities/vacancy/ui/VacancyCardSkeleton";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import ErrorMessage from "src/shared/ui/error-message/ErrorMessage.tsx";
import EmptyState from "src/shared/ui/empty-state/EmptyState.tsx";

const VacanciesList = () => {
  const { fetchVacancies, vacancies, isLoadingList, listError } =
    useVacancyStore(
      useShallow((state) => ({
        fetchVacancies: state.fetchVacancies,
        vacancies: state.vacancies,
        isLoadingList: state.isLoadingList,
        listError: state.listError,
      })),
    );

  useEffect(() => {
    fetchVacancies();
  }, []);

  return (
    <section
      className={
        "max-w-[1440px] mt-36 py-5  mx-auto text-center space-y-8 overflow-x-hidden"
      }
    >
      {isLoadingList &&
        Array.from({ length: 5 }).map((_, i) => (
          <VacancyCardSkeleton key={i} />
        ))}
      {listError && <ErrorMessage error={listError} onRetry={fetchVacancies} />}
      {!isLoadingList && !listError && vacancies.length === 0 && <EmptyState />}
      {vacancies.map((vacancy) => (
        <VacancyCard vacancy={vacancy} />
      ))}
    </section>
  );
};

export default VacanciesList;
