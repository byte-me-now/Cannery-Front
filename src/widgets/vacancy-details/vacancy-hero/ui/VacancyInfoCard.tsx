import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import {
  MetaItem,
  MetaText,
} from "src/entities/vacancy/ui/vacancy-meta-item.tsx";
import { getVacancyMetaConfig } from "src/widgets/vacancy-details/vacancy-hero/lib/getVacancyMetaConfig.ts";

interface Props {
  vacancy: Vacancy;
}

const VacancyInfoCard = ({ vacancy }: Props) => {
  const metaItems = getVacancyMetaConfig(vacancy);

  return (
    <div
      className={
        "bg-surface text-accent flex flex-col justify-between rounded-2xl p-5 w-full max-w-[320px]"
      }
    >
      {metaItems.map((item) => (
        <MetaItem icon={item.icon}>
          <MetaText label={item.label} value={item.value} />
        </MetaItem>
      ))}
    </div>
  );
};

export default VacancyInfoCard;
