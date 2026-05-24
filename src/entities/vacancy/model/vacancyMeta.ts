import type { LucideIcon } from "lucide-react";
import { List, User, Star, BookText } from "lucide-react";

interface vacancyMetaField {
  icon: LucideIcon;
  label: "Responsibilities" | "Requirements" | "We offer" | "About the role";
  value: "responsibilities" | "requirements" | "weOffer" | "about";
}

export const vacancyMeta: vacancyMetaField[] = [
  {
    icon: BookText,
    label: "About the role",
    value: "about",
  },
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
