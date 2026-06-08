import {
  BriefcaseBusiness,
  Calendar1,
  Clock8,
  Banknote,
  type LucideIcon,
} from "lucide-react";
import type { Vacancy } from "src/entities/vacancy/model/types.ts";
import { formatDate } from "src/shared/lib/date/formatDate.ts";
import i18n from "src/shared/i18n/index.ts";
import { formatSalary } from "src/shared/lib/salary/formatSalary.ts";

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
    label: i18n.t("vacancy-hero.department"),
    value: vacancy.department,
  },
  {
    id: "employment",
    icon: Clock8,
    label: i18n.t("vacancy-hero.employment-time"),
    value: vacancy.employmentType,
  },
  {
    id: "posted",
    icon: Calendar1,
    label: i18n.t("vacancy-hero.posted"),
    value: formatDate(vacancy.postedAt),
  },
  {
    id: "salary",
    icon: Banknote,
    label: i18n.t("vacancy-hero.salary"),
    value: formatSalary(vacancy.salaryMin, vacancy.salaryMax, i18n.language),
  },
];
