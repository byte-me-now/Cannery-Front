import type { LucideIcon } from "lucide-react";

interface VacancyMetaRowProps {
  icon: LucideIcon;
  label: string;
  points: string[];
}

export const VacancyMetaRow = ({
  icon: Icon,
  label,
  points,
}: VacancyMetaRowProps) => {
  return (
    <div className={"grid gap-10 md:grid-cols-[1fr_3fr] -mt-14"}>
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

      <ul className={"list-disc list-inside"}>
        {typeof points === "string" ? (
          <p className={"text-zinc-400 max-w-[300px]"}>{points}</p>
        ) : (
          points.map((point) => (
            <li key={point} className={"text-zinc-400 text-body"}>
              {point}
            </li>
          ))
        )}
      </ul>
    </div>
  );
};
