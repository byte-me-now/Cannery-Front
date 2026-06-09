import type { LucideIcon } from "lucide-react";
import { List, User, Star, BookText } from "lucide-react";

export interface VacancyMetaField {
  icon: LucideIcon;
  value: "responsibilities" | "requirements" | "weOffer" | "about";
}

export const vacancyMeta: VacancyMetaField[] = [
  {
    icon: BookText,
    value: "about",
  },
  {
    icon: List,
    value: "responsibilities",
  },
  {
    icon: User,
    value: "requirements",
  },
  {
    icon: Star,
    value: "weOffer",
  },
];
