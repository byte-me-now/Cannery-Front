import { MetaItem } from "src/entities/vacancy/ui/vacancy-meta-item.tsx";
import { MetaText } from "src/entities/vacancy/ui/vacancy-meta-text.tsx";
import { getVacancyMetaConfig } from "src/widgets/vacancy-details/vacancy-hero/lib/getVacancyMetaConfig.ts";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";

const VacancyInfoCard = () => {
  const { currentVacancy } = useVacancyStore();
  if (!currentVacancy) return null;

  const metaItems = getVacancyMetaConfig(currentVacancy);

  return (
    <div
      className={
        "bg-surface text-accent flex flex-col gap-2 sm:gap-3 rounded-2xl p-3 sm:p-5 w-full max-w-[170px] sm:max-w-[200px] md:max-w-[320px]"
      }
    >
      {metaItems.map((item) => (
        <MetaItem icon={item.icon} key={item.value}>
          <MetaText label={item.label} value={item.value} />
        </MetaItem>
      ))}
    </div>
  );
};

export default VacancyInfoCard;
