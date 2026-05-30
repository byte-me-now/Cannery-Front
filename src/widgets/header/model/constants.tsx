import {
  AmericanFlag,
  RussiaFlag,
  UkraineFlag,
} from "src/shared/assets/icons/flags";

export const FLAG_ITEMS = [
  {
    key: "ukraine",
    flag: <UkraineFlag className="w-[20px] h-[20px]" />,
    label: "Ukraine",
  },
  {
    key: "russia",
    flag: <RussiaFlag className="w-[20px] h-[20px]" />,
    label: "Russia",
  },
  {
    key: "usa",
    flag: <AmericanFlag className="w-[20px] h-[20px]" />,
    label: "English",
  },
];
