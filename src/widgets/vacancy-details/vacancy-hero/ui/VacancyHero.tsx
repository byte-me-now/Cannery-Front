import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import BackLink from "src/shared/ui/back-link/BackLink.tsx";
import VacancyInfoCard from "src/widgets/vacancy-details/vacancy-hero/ui/VacancyInfoCard.tsx";
import VacancyGeneralInfo from "src/widgets/vacancy-details/vacancy-hero/ui/VacancyGeneralInfo.tsx";

interface Props {
  vacancy: Vacancy;
}

const VacancyHero = ({ vacancy }: Props) => {
  return (
    <section className={"max-w-[1440px] mx-auto"}>
      <BackLink />
      <header className={"flex justify-between"}>
        <VacancyGeneralInfo vacancy={vacancy} />

        <VacancyInfoCard vacancy={vacancy} />
      </header>
    </section>
  );
};

export default VacancyHero;
