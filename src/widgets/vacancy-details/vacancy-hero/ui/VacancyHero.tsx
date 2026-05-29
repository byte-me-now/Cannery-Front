import BackLink from "src/shared/ui/back-link/BackLink.tsx";
import VacancyInfoCard from "src/widgets/vacancy-details/vacancy-hero/ui/VacancyInfoCard.tsx";
import VacancyGeneralInfo from "src/widgets/vacancy-details/vacancy-hero/ui/VacancyGeneralInfo.tsx";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";

const VacancyHero = () => {
  const { currentVacancy } = useVacancyStore();

  if (!currentVacancy) return null;

  return (
    <section className={"max-w-[1440px] mx-auto"}>
      <BackLink />
      <header className={"flex justify-between"}>
        <VacancyGeneralInfo />
        <VacancyInfoCard />
      </header>
    </section>
  );
};

export default VacancyHero;
