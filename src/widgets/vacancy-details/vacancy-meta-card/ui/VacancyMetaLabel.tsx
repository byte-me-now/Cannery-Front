import type { LucideIcon } from "lucide-react";

const VacancyMetaLabel = ({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) => {
  return (
    <div className={"flex items-center gap-5"}>
      <div
        className={
          "bg-surface p-3 rounded-2xl border border-solid border-zinc-600"
        }
      >
        <Icon strokeWidth={1} />
      </div>

      <h4 className={"text-h4"}>{label}</h4>
    </div>
  );
};

export default VacancyMetaLabel;
