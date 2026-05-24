import { useParams } from "react-router-dom";
import { vacancies } from "src/entities/vacancy/api/mock.ts";
import { VacancyHero, VacancySections } from "src/widgets";

const VacancyDetails = () => {
  const { id } = useParams();
  const vacancy = vacancies.find((vacancy) => vacancy.id === id);

  if (!vacancy) {
    return <p>not found</p>;
  }

  return (
    <div className={"px-3 mx-auto"}>
      <VacancyHero vacancy={vacancy} />

      <VacancySections vacancy={vacancy} />
    </div>
  );
};

export default VacancyDetails;
