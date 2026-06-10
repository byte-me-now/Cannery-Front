import { MapPin } from "lucide-react";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useTranslation } from "react-i18next";

const VacancyGeneralInfo = () => {
  const { t } = useTranslation();
  const { currentVacancy } = useVacancyStore();

  if (!currentVacancy) return null;

  return (
    <div className={"space-y-5"}>
      <p
        className={
          "bg-transparent border border-white/50 border-solid p-2 text-accent font-semibold text-sm inline-block rounded-2xl uppercase"
        }
      >
        {t(`departments.${currentVacancy.department}`, currentVacancy.department)}
      </p>
      <h1 className={"text-accent text-h3 sm:text-h2 font-heading "}>
        {currentVacancy.title}
      </h1>
      <p className={"text-accent flex items-center gap-3 text-body"}>
        <MapPin /> {currentVacancy.location}
      </p>
    </div>
  );
};

export default VacancyGeneralInfo;
