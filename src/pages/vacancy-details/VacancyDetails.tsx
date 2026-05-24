import { useParams } from "react-router-dom";
import { vacancies } from "src/entities/vacancy/api/mock.ts";
import { VacancyHero, VacancySections } from "src/widgets";
import PageNotFound from "src/shared/ui/page-not-found/PageNotFound.tsx";

const VacancyDetails = () => {
  const { id } = useParams();
  const vacancy = vacancies.find((vacancy) => vacancy.id === id);

  if (!vacancy) {
    return <PageNotFound />;
  }

  return (
    <div className={"px-3 mx-auto"}>
      <VacancyHero vacancy={vacancy} />
      <VacancySections vacancy={vacancy} />
    </div>
  );
};

export default VacancyDetails;
