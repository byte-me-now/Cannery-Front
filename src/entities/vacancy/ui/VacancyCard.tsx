import { Link } from "react-router";
import type { Vacancies } from "src/entities/vacancy/model/types.ts";
import { formatSalary } from "src/shared/lib/salary/formatSalary.ts";
import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";
import { backgrounds } from "src/entities/vacancy/model/constants.ts";

interface VacancyCardProps {
  vacancy: Vacancies;
  index: number;
}

const VacancyCard = ({ vacancy, index }: VacancyCardProps) => {
  const { i18n } = useTranslation();
  const bgIndex = index % backgrounds.length;
  const currentBg = backgrounds[bgIndex];

  return (
    <Link
      to={`/vacancy/${vacancy.id}`}
      key={vacancy.id}
      className={
        "bg-center bg-no-repeat bg-cover w-full flex p-3 justify-between text-left  py-4 border border-transparent hover:border-primary transition-all cursor-pointer duration-200 border-solid rounded-2xl "
      }
      style={{ backgroundImage: `url(${currentBg})` }}
    >
      <div className={"flex flex-col gap-4 w-full"}>
        <p
          className={
            "text-body p-2 bg-transparent border border-solid border-white/50 font-semibold w-max rounded-2xl"
          }
        >
          {vacancy.department}
        </p>
        <div
          className={
            "flex items-center justify-between lg:gap-2 lg:justify-stretch w-full text-h5 xl:text-h4"
          }
        >
          <h2 className={"font-heading"}>{vacancy.title}</h2>
          <p className={"text-zinc-400 whitespace-nowrap"}>
            {formatSalary(vacancy, i18n.language)}
          </p>
        </div>
        <p className={"  flex gap-2 "}>
          <MapPin />
          {vacancy.location}
        </p>
      </div>
    </Link>
  );
};

export default VacancyCard;
