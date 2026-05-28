import { mockVacancies } from "src/entities/vacancy/api/mock.ts";
import VacancyCard from "src/entities/vacancy/ui/VacancyCard.tsx";

const VacanciesList = () => {
  return (
    <section
      className={
        "max-w-[1440px] mt-36 py-5  mx-auto text-center space-y-8 overflow-x-hidden"
      }
    >
      {mockVacancies.map((vacancy) => (
        <VacancyCard vacancy={vacancy} />
      ))}
    </section>
  );
};

export default VacanciesList;
