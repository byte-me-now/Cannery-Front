// import { mockVacancies } from "src/entities/vacancy/api/mock.ts";
import VacancyCard from "src/entities/vacancy/ui/VacancyCard.tsx";
import VacancyCardSkeletonList from "src/entities/vacancy/ui/skeleton/VacancyCardSkeletonList.tsx";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import ErrorMessage from "src/shared/ui/error-message/ErrorMessage.tsx";
import EmptyState from "src/shared/ui/empty-state/EmptyState.tsx";
import { VacancySort } from "src/features/vacancy-sort";
import { sortVacancies } from "src/entities/vacancy/lib/sortVacancies.ts";

const VacanciesList = () => {
  const [
    fetchVacancies,
    vacancies,
    isLoadingList,
    listError,
    sortField,
    sortDirection,
  ] = useVacancyStore(
    useShallow((state) => [
      state.fetchVacancies,
      state.vacancies,
      state.isLoadingList,
      state.listError,
      state.sortField,
      state.sortDirection,
    ]),
  );

  const sortedVacancies = useMemo(
    () => sortVacancies(vacancies, sortField, sortDirection),
    [vacancies, sortField, sortDirection],
  );

  useEffect(() => {
    fetchVacancies();
  }, [fetchVacancies]);

  return (
    <section
      className={
        "max-w-[1440px] -mt-6 pb-6  mx-auto text-center space-y-8 overflow-x-hidden"
      }
    >
      {isLoadingList && <VacancyCardSkeletonList />}
      {listError && <ErrorMessage error={listError} onRetry={fetchVacancies} />}
      {!isLoadingList && !listError && vacancies.length === 0 && <EmptyState />}

      {!isLoadingList && !listError && vacancies.length > 0 && (
        <>
          <VacancySort />
          <div className={"flex flex-col md:grid md:grid-cols-2 gap-5"}>
            {sortedVacancies.map((vacancy) => (
              <VacancyCard vacancy={vacancy} key={vacancy.id} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default VacanciesList;
