import { vacancyMeta } from "src/entities/vacancy/model/vacancyMeta.ts";
import Hr from "src/shared/ui/hr/Hr.tsx";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import { Fragment } from "react";
import { VacancyMetaRow } from "src/widgets/vacancy-details/vacancy-meta-card/ui/VacancyMetaRow.tsx";

interface Props {
  vacancy: Vacancy;
}

export const VacancyMetaCard = ({ vacancy }: Props) => {
  return (
    <>
      {vacancyMeta.map((item) => (
        <Fragment key={item.value}>
          <Hr />
          <VacancyMetaRow
            icon={item.icon}
            label={item.label}
            points={
              vacancy.fullDescription[
                item.value as keyof typeof vacancy.fullDescription
              ] as string[]
            }
          />
        </Fragment>
      ))}
    </>
  );
};

export default VacancyMetaCard;
