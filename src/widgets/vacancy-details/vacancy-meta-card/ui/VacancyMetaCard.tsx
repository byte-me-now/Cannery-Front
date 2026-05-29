import { vacancyMeta } from "src/entities/vacancy/model/vacancyMeta.ts";
import Hr from "src/shared/ui/hr/Hr.tsx";
import { Fragment } from "react";
import { VacancyMetaRow } from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaRow.tsx";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";

export const VacancyMetaCard = () => {
  const { currentVacancy } = useVacancyStore();

  if (!currentVacancy) return null;

  return (
    <>
      {vacancyMeta.map((item) => (
        <Fragment key={item.value}>
          <Hr />
          <VacancyMetaRow
            icon={item.icon}
            label={item.label}
            points={currentVacancy.fullDescription[item.value]}
          />
        </Fragment>
      ))}
    </>
  );
};

export default VacancyMetaCard;
