import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useShallow } from "zustand/react/shallow";
import { buttons } from "src/features/vacancy-sort/model/constants.tsx";

const VacancySortButtons = () => {
  const { sortField, setSortField } = useVacancyStore(
    useShallow((state) => ({
      sortField: state.sortField,
      setSortField: state.setSortField,
    })),
  );

  return (
    <>
      {buttons.map(({ field, icon, label }) => (
        <button
          key={field}
          onClick={() => setSortField(field)}
          className={`${sortField === field ? "bg-primary" : "bg-surface"} text-[12px] sm:text-[1rem] text-accent p-3 rounded-2xl flex gap-3 transition-all duration-200 items-center hover:opacity-70`}
        >
          {icon} {label}
        </button>
      ))}
    </>
  );
};

export default VacancySortButtons;
