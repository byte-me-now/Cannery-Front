import VacancyMetaCard from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaCard.tsx";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import VacancyContacts from "src/widgets/vacancy-details/vacancy-sections/ui/VacancyContacts.tsx";

const VacancySections = () => {
  const { currentVacancy } = useVacancyStore();

  if (!currentVacancy) return null;

  return (
    <section
      className={
        "max-w-[1440px] mx-auto text-accent flex flex-col gap-20 mt-10 relative"
      }
    >
      <VacancyMetaCard />
      <VacancyContacts />
    </section>
  );
};

export default VacancySections;
