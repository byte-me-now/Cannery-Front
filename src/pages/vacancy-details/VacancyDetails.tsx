import { useParams } from "react-router-dom";
import { vacancies } from "src/entities/vacancy/api/mock.ts";
import { VacancyHero, VacancySections } from "src/widgets";
import PageNotFound from "src/shared/ui/page-not-found/PageNotFound.tsx";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useEffect } from "react";

const VacancyDetails = () => {
  const { id } = useParams();
  const { setVacancy, clearVacancy } = useVacancyStore();

  const vacancy = vacancies.find((vacancy) => vacancy.id === id);

  useEffect(() => {
    if (vacancy) setVacancy(vacancy);
    else clearVacancy();

    return () => clearVacancy();
  }, [vacancy, setVacancy, clearVacancy]);

  if (!vacancy) {
    return <PageNotFound />;
  }

  return (
    <div className={"px-3 mx-auto"}>
      <VacancyHero />
      <VacancySections />
    </div>
  );
};

export default VacancyDetails;
