import VacancyMetaCard from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaCard.tsx";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";

interface Props {
  vacancy: Vacancy;
}

const VacancySections = ({ vacancy }: Props) => {
  return (
    <section
      className={
        "max-w-[1440px] mx-auto text-accent flex flex-col gap-20 mt-10"
      }
    >
      <VacancyMetaCard vacancy={vacancy} />
    </section>
  );
};

export default VacancySections;
