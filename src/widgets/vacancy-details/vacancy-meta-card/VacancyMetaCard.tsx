import { vacancyMeta } from "src/entities/vacancy/model/vacancyMeta.ts";
import Hr from "src/shared/ui/hr/Hr.tsx";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import { Fragment } from "react";

interface Props {
  vacancy: Vacancy;
}

export const VacancyMetaCard = ({ vacancy }: Props) => {
  return (
    <>
      {vacancyMeta.map((item) => (
        <Fragment key={item.value}>
          <Hr />
          <div className={"grid gap-10 md:grid-cols-[1fr_3fr] -mt-14"}>
            <div className={"flex items-center gap-5"}>
              <div
                className={
                  "bg-surface p-3 rounded-2xl border border-solid border-zinc-600"
                }
              >
                <item.icon strokeWidth={1} />
              </div>

              <h4 className={"text-h4"}>{item.label}</h4>
            </div>

            <ul className={"list-disc list-inside"}>
              {vacancy.fullDescription[item.value].map((point) => (
                <li className={"text-zinc-400 text-body"}>{point}</li>
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </>
  );
};

export default VacancyMetaCard;
