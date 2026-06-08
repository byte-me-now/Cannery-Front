import { Link } from "react-router";
import type { Vacancies } from "src/entities/vacancy/model/types.ts";
import { formatSalary } from "src/shared/lib/salary/formatSalary.ts";
import { useTranslation } from "react-i18next";

interface VacancyCardProps {
  vacancy: Vacancies;
}

const VacancyCard = ({ vacancy }: VacancyCardProps) => {
  const { i18n } = useTranslation();

  return (
    <Link
      to={`/vacancy/${vacancy.id}`}
      key={vacancy.id}
      className={
        "bg-surface w-full sm:w-[75%] flex flex-col gap-2  py-4 mx-auto border border-transparent hover:border-primary hover:scale-[1.05] transition-all cursor-pointer duration-200 border-solid rounded-2xl "
      }
    >
      <p className={"text-body text-zinc-200"}>{vacancy.department}</p>
      <h2 className={"text-h2 text-zinc-100"}>{vacancy.title}</h2>
      <p className={" text-zinc-400"}>
        {vacancy.salaryMin === null && vacancy.salaryMax === null
          ? "Salary negotiable"
          : formatSalary(
              vacancy.salaryMin,
              vacancy.salaryMax,
              i18n.language,
            )}{" "}
      </p>
      <p className={" text-zinc-400"}>{vacancy.location}</p>
    </Link>
  );
};

export default VacancyCard;
