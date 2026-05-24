import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  label: string;
  value: string;
};

const VacancyMetaItem = ({ icon: Icon, label, value }: Props) => {
  return (
    <div className={"flex items-center gap-3"}>
      <div>
        <Icon />
      </div>

      <div>
        <p className={"text-zinc-400"}>{label}</p>
        <p>{value}</p>
      </div>
    </div>
  );
};

export default VacancyMetaItem;
