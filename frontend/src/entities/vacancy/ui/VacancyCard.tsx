import { Link } from "react-router";
import type { Vacancies } from "src/entities/vacancy/model/types.ts";
import { formatSalary } from "src/shared/lib/salary/formatSalary.ts";
import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";
import { backgrounds } from "src/entities/vacancy/model/constants.ts";

interface VacancyCardProps {
  vacancy: Vacancies;
}

const VacancyCard = ({ vacancy }: VacancyCardProps) => {
  const { t, i18n } = useTranslation();
  const currentBg = backgrounds[vacancy.id % backgrounds.length];

  return (
    <Link
      to={`/vacancy/${vacancy.id}`}
      key={vacancy.id}
      className={
        "relative overflow-hidden w-full flex p-3 text-left py-4 border border-transparent hover:border-primary transition-all cursor-pointer duration-200 border-solid rounded-2xl"
      }
    >
      <img
        src={currentBg}
        alt=""
        loading="lazy"
        decoding="async"
        className={"absolute inset-0 w-full h-full object-cover object-center"}
      />
      <div className={"absolute inset-0 bg-gradient-to-b from-black/10 via-black/50 to-black/85"} />

      <div className={"relative z-10 flex flex-col gap-4 w-full"}>
        <p
          className={
            "text-body p-2 bg-white/10 backdrop-blur-md border border-solid border-white/30 font-semibold w-max rounded-2xl shadow-sm"
          }
        >
          {t(`departments.${vacancy.department}`, vacancy.department)}
        </p>
        <div className={"flex flex-col gap-1 w-full text-h5 xl:text-h4"}>
          <h2 className={"font-heading text-zinc-300 leading-tight"}>{vacancy.title}</h2>
          <p className={"text-white font-semibold text-sm sm:text-base"}>
            {formatSalary(vacancy, i18n.language)}
          </p>
        </div>
        <p className={"flex gap-2 text-zinc-400"}>
          <MapPin className={"text-zinc-500"} />
          {vacancy.location}
        </p>
      </div>
    </Link>
  );
};

export default VacancyCard;
