import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import { FLAG_ITEMS } from "src/widgets/header/model/constants.tsx";
import { UkraineFlag } from "src/shared/assets/icons/flags";
import { useTranslation } from "react-i18next";
import { useVacancyStore } from "src/entities/vacancy/model/store.ts";
import { useShallow } from "zustand/react/shallow";
import { useParams } from "react-router-dom";

const DropdownFlags = () => {
  const { i18n } = useTranslation();
  const [fetchVacancies, fetchVacancyById] = useVacancyStore(
    useShallow((state) => [state.fetchVacancies, state.fetchVacancyById]),
  );
  const { id } = useParams<{ id: string }>();

  const handleClick = (key: string) => {
    if (key === i18n.language) return;
    i18n.changeLanguage(key);
    localStorage.setItem("cfb-locale", key);
    fetchVacancies();
    if (Number(id)) fetchVacancyById(Number(id));
  };

  const currentItem = FLAG_ITEMS.find((item) => item.key === i18n.language);

  return (
    <Dropdown placement="bottom-end" classNames={{ content: "min-w-0 w-auto" }}>
      <DropdownTrigger>
        <button className={"flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"}>
          {currentItem ? currentItem.flag : <UkraineFlag className={"w-[20px] h-[20px]"} />}
          <span className={"text-sm font-medium text-zinc-300"}>
            {currentItem?.label ?? "Uk"}
          </span>
        </button>
      </DropdownTrigger>
      <DropdownMenu classNames={{ base: "p-1" }}>
        {FLAG_ITEMS.map(({ key, flag, label }) => (
          <DropdownItem
            key={key}
            startContent={flag}
            onClick={() => handleClick(key)}
            classNames={{ base: "px-2 py-1.5" }}
          >
            {label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default DropdownFlags;
