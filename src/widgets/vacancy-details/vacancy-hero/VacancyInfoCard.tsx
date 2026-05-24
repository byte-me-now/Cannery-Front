import { BriefcaseBusiness, Calendar1, Clock8 } from "lucide-react";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import { formatDate } from "src/shared/lib/date/formatDate.ts";
import VacancyMetaItem from "src/entities/vacancy/ui/vacancy-meta-item.tsx";

interface Props {
  vacancy: Vacancy;
}

const VacancyInfoCard = ({ vacancy }: Props) => {
  const formattedDate = formatDate(vacancy.postedAt);

  return (
    <div
      className={
        "bg-surface text-accent flex flex-col justify-between rounded-2xl p-5 w-full max-w-[320px]"
      }
    >
      <VacancyMetaItem
        icon={BriefcaseBusiness}
        label={"Department"}
        value={vacancy.category}
      />
      <VacancyMetaItem
        icon={Clock8}
        label={"Employment-time"}
        value={"Full time"}
      />
      <VacancyMetaItem
        icon={Calendar1}
        label={"Posted"}
        value={formattedDate}
      />
    </div>
  );
};

export default VacancyInfoCard;
