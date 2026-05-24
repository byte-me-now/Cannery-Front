import Hr from "src/shared/ui/hr/Hr.tsx";
import { BookText } from "lucide-react";
import VacancyMetaCard from "src/widgets/vacancy-details/vacancy-meta-card/VacancyMetaCard.tsx";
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
      <Hr />
      <div className={"grid gap-10 md:grid-cols-[1fr_3fr] -mt-14"}>
        <div className={"flex items-center gap-5"}>
          <div
            className={
              "bg-surface p-3 rounded-2xl border border-solid border-zinc-600"
            }
          >
            <BookText strokeWidth={1} />
          </div>

          <h4 className={"text-h4"}>About the role</h4>
        </div>

        <p className={"text-zinc-400 max-w-[300px]"}>
          {vacancy.fullDescription.about}
        </p>
      </div>

      <VacancyMetaCard vacancy={vacancy} />
    </section>
  );
};

export default VacancySections;
