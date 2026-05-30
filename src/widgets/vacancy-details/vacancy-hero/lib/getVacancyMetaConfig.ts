import {
  BriefcaseBusiness,
  Calendar1,
  Clock8,
  type LucideIcon,
} from "lucide-react";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import { formatDate } from "src/shared/lib/date/formatDate.ts";

interface MetaConfigItem {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
}

export const getVacancyMetaConfig = (vacancy: Vacancy): MetaConfigItem[] => [
  {
    id: "department",
    icon: BriefcaseBusiness,
    label: "Department",
    value: vacancy.department,
  },
  {
    id: "employment",
    icon: Clock8,
    label: "Employment-time",
    value: vacancy.employmentType,
  },
  {
    id: "posted",
    icon: Calendar1,
    label: "Posted",
    value: formatDate(vacancy.postedAt),
  },
];
