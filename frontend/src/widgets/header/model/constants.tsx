import {
  AmericanFlag,
  UkraineFlag,
} from "src/shared/assets/icons/flags";

export const FLAG_ITEMS = [
  {
    key: "uk",
    flag: <UkraineFlag className="w-[20px] h-[20px]" />,
    label: "Uk",
  },
  // { key: "ru", flag: <RussiaFlag className="w-[20px] h-[20px]" />, label: "Ru" }, // temporarily disabled
  {
    key: "en",
    flag: <AmericanFlag className="w-[20px] h-[20px]" />,
    label: "En",
  },
];
