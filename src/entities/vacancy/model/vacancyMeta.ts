import type { LucideIcon } from "lucide-react";
import { List, User, Star } from "lucide-react";

interface vacancyMetaField {
  icon: LucideIcon;
  label: "Responsibilities" | "Requirements" | "We offer";
  value: "responsibilities" | "requirements" | "weOffer";
}

export const vacancyMeta: vacancyMetaField[] = [
  {
    icon: List,
    label: "Responsibilities",
    value: "responsibilities",
  },
  {
    icon: User,
    label: "Requirements",
    value: "requirements",
  },
  {
    icon: Star,
    label: "We offer",
    value: "weOffer",
  },
];
