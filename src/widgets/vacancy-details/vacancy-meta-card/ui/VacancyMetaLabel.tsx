import type { LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

const VacancyMetaLabel = ({
  icon: Icon,
  value,
}: {
  icon: LucideIcon;
  value: string;
}) => {
  const { t } = useTranslation();

  return (
    <div className={"flex items-center gap-5"}>
      <div
        className={
          "bg-surface p-3 rounded-2xl border border-solid border-zinc-600"
        }
      >
        <Icon strokeWidth={1} />
      </div>

      <h4 className={"text-h4 font-heading"}>
        {t(`vacancy-sections.${value}`)}
      </h4>
    </div>
  );
};

export default VacancyMetaLabel;
