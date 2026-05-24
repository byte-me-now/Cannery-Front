import { useParams } from "react-router-dom";
import { vacancies } from "src/entities/vacancy/api/mock.ts";
import { VacancyHero, VacancySections } from "src/widgets";

const VacancyDetails = () => {
  const { id } = useParams();
  const vacancy = vacancies.find((vacancy) => vacancy.id === id);

  if (!vacancy) {
    return (
      <>
        <p className={"text-center text-accent text-7xl font-light mt-10"}>
          404
        </p>
        <h1 className={"text-accent text-center text-h1"}>Not Found</h1>
      </>
    );
  }

  return (
    <div className={"px-3 mx-auto"}>
      <VacancyHero vacancy={vacancy} />

      <VacancySections vacancy={vacancy} />
    </div>
  );
};

export default VacancyDetails;
