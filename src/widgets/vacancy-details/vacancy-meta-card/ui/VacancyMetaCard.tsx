import { vacancyMeta } from "src/entities/vacancy/model/vacancyMeta.ts";
import Hr from "src/shared/ui/hr/Hr.tsx";
import { Fragment } from "react";
import { VacancyMetaRow } from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaRow.tsx";

export const VacancyMetaCard = () => {
  return (
    <>
      {vacancyMeta.map((item) => (
        <Fragment key={item.value}>
          <Hr />
          <VacancyMetaRow item={item} />
        </Fragment>
      ))}
    </>
  );
};

export default VacancyMetaCard;
