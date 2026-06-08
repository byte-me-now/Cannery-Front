import {
  AmericanFlag,
  RussiaFlag,
  UkraineFlag,
} from "src/shared/assets/icons/flags";

export const FLAG_ITEMS = [
  {
    key: "uk",
    flag: <UkraineFlag className="w-[20px] h-[20px]" />,
    label: "Ukraine",
  },
  {
    key: "ru",
    flag: <RussiaFlag className="w-[20px] h-[20px]" />,
    label: "Russia",
  },
  {
    key: "en",
    flag: <AmericanFlag className="w-[20px] h-[20px]" />,
    label: "English",
  },
];
