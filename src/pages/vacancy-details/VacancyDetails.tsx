import { useParams } from "react-router-dom";
import { VacancyHero, VacancySections } from "src/widgets";
import PageNotFound from "src/shared/ui/page-not-found/PageNotFound.tsx";
import { useSyncVacancy } from "src/entities/vacancy/lib/useSyncVacancy.ts";

const VacancyDetails = () => {
  const { id } = useParams();
  const vacancy = useSyncVacancy(id);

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
