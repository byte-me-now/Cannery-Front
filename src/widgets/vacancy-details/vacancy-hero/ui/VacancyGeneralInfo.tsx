import { ArrowUpRight, MapPin } from "lucide-react";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";

const VacancyGeneralInfo = () => {
  const { currentVacancy } = useVacancyStore();

  if (!currentVacancy) return null;

  return (
    <div className={"space-y-5"}>
      <p
        className={
          "bg-transparent border border-white/50 border-solid p-2 text-accent font-semibold text-sm inline-block rounded-2xl uppercase"
        }
      >
        {currentVacancy.department}
      </p>
      <h1 className={"text-accent text-h1"}>{currentVacancy.title}</h1>
      <p className={"text-accent flex items-center gap-3 text-body"}>
        <MapPin /> {currentVacancy.location}
      </p>
      <button
        className={
          "bg-primary text-accent p-3 rounded-2xl flex gap-3 transition-all duration-200 items-center hover:opacity-70"
        }
      >
        Apply now <ArrowUpRight />
      </button>
    </div>
  );
};

export default VacancyGeneralInfo;
