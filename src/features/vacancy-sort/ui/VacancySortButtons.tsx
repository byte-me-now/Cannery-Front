import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useShallow } from "zustand/react/shallow";
import { buttons } from "src/features/vacancy-sort/model/constants.tsx";
import { useTranslation } from "react-i18next";

const VacancySortButtons = () => {
  const { t } = useTranslation();

  const { sortField, setSortField } = useVacancyStore(
    useShallow((state) => ({
      sortField: state.sortField,
      setSortField: state.setSortField,
    })),
  );

  return (
    <>
      {buttons.map(({ field, icon: Icon }) => (
        <button
          key={field}
          onClick={() => setSortField(field)}
          className={`${sortField === field ? "bg-primary" : "bg-surface"} opacity-85 text-[12px] sm:text-[1rem] text-accent p-2 sm:p-3 rounded-2xl flex gap-2 sm:gap-3 transition-all duration-200 items-center hover:opacity-70`}
        >
          <Icon className="size-[15px] sm:size-6" />{" "}
          {t(`vacancies-list.${field}`)}
        </button>
      ))}
    </>
  );
};

export default VacancySortButtons;
