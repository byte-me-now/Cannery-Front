import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import { MapPin, ArrowUpRight } from "lucide-react";
import BackLink from "src/shared/ui/back-link/BackLink.tsx";
import VacancyInfoCard from "src/widgets/vacancy-details/vacancy-hero/VacancyInfoCard.tsx";

interface Props {
  vacancy: Vacancy;
}

const VacancyHero = ({ vacancy }: Props) => {
  return (
    <section className={"max-w-[1440px] mx-auto"}>
      <BackLink />
      <header className={"flex justify-between"}>
        <div className={"space-y-5"}>
          <p
            className={
              "bg-transparent border border-white/50 border-solid p-2 text-accent font-semibold text-sm inline-block rounded-2xl uppercase"
            }
          >
            {vacancy.category}
          </p>
          <h1 className={"text-accent text-h1"}>{vacancy.title}</h1>
          <p className={"text-accent flex items-center gap-3 text-body"}>
            <MapPin /> {vacancy.location}
          </p>
          <button
            className={
              "bg-primary text-accent p-3 rounded-2xl flex gap-3 transition-all duration-200 items-center hover:opacity-70"
            }
          >
            Apply now <ArrowUpRight />
          </button>
        </div>

        <VacancyInfoCard vacancy={vacancy} />
      </header>
    </section>
  );
};

export default VacancyHero;
