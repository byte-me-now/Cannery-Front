import { Target, CalendarArrowDown, ArrowUpAZ } from "lucide-react";
import type { SortField } from "src/entities/vacancy/model/store.types.ts";

export const buttons = [
  { field: "relevance" as SortField, icon: <Target /> },
  {
    field: "date" as SortField,
    icon: <CalendarArrowDown />,
  },
  { field: "alphabet" as SortField, icon: <ArrowUpAZ /> },
];
