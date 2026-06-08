import VacancyMetaLabel from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaLabel.tsx";
import VacancyMetaPointsList from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaPointsList.tsx";
import type { VacancyMetaField } from "src/entities/vacancy/model/vacancyMeta.ts";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";

interface VacancyMetaRowProps {
  item: VacancyMetaField;
}

export const VacancyMetaRow = ({ item }: VacancyMetaRowProps) => {
  const { currentVacancy } = useVacancyStore();
  if (!currentVacancy) return null;

  return (
    <div className={"grid gap-5 lg:gap-10  lg:grid-cols-[1fr_3fr] -mt-14"}>
      <VacancyMetaLabel icon={item.icon} value={item.value} />
      <VacancyMetaPointsList
        points={currentVacancy.fullDescription[item.value]}
      />
    </div>
  );
};
