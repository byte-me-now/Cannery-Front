import BackLink from "src/shared/ui/back-link/BackLink.tsx";
import VacancyInfoCard from "src/widgets/vacancy-details/vacancy-hero/ui/VacancyInfoCard.tsx";
import VacancyGeneralInfo from "src/widgets/vacancy-details/vacancy-hero/ui/VacancyGeneralInfo.tsx";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { backgrounds } from "src/entities/vacancy/model/constants.ts";

const VacancyHero = () => {
  const { currentVacancy } = useVacancyStore();

  if (!currentVacancy) return null;

  const bg = backgrounds[currentVacancy.id % backgrounds.length];

  return (
    <section
      className={"relative w-[100vw] -mx-3 sm:-mx-8 mb-10 bg-cover bg-center bg-no-repeat py-20"}
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className={"absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/85"} />

      <div className={"relative z-10 max-w-[1440px] mx-auto px-3 sm:px-8 flex flex-col gap-10"}>
        <BackLink />
        <div className={"flex justify-between items-end gap-4 flex-wrap"}>
          <VacancyGeneralInfo />
          <VacancyInfoCard />
        </div>
      </div>
    </section>
  );
};

export default VacancyHero;
