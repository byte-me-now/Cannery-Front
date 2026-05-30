import { Target, CalendarArrowDown, ArrowUpAZ } from "lucide-react";
import type { SortField } from "src/entities/vacancy/model/store.types.ts";

export const buttons = [
  { field: "relevance" as SortField, icon: <Target />, label: "By relevance" },
  {
    field: "date" as SortField,
    icon: <CalendarArrowDown />,
    label: "By creation date",
  },
  { field: "alphabet" as SortField, icon: <ArrowUpAZ />, label: "By alphabet" },
];
