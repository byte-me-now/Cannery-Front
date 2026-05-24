import type { LucideIcon } from "lucide-react";
import VacancyMetaLabel from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaLabel.tsx";
import VacancyMetaPointsList from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaPointsList.tsx";

interface VacancyMetaRowProps {
  icon: LucideIcon;
  label: string;
  points: string[] | string;
}

export const VacancyMetaRow = ({
  icon,
  label,
  points,
}: VacancyMetaRowProps) => {
  return (
    <div className={"grid gap-10 md:grid-cols-[1fr_3fr] -mt-14"}>
      <VacancyMetaLabel icon={icon} label={label} />
      <VacancyMetaPointsList points={points} />
    </div>
  );
};
