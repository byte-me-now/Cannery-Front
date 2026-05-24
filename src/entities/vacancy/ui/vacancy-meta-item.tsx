import type { LucideIcon } from "lucide-react";
import * as React from "react";

interface MetaItemProps {
  icon: LucideIcon;
  children: React.ReactNode;
}

export const MetaItem = ({ icon: Icon, children }: MetaItemProps) => (
  <div className={"flex items-center gap-3"}>
    <div className={"shrink-0"}>
      <Icon strokeWidth={1} />
    </div>

    <div>{children}</div>
  </div>
);

interface MetaTextProps {
  label: string;
  value: string;
}

export const MetaText = ({ label, value }: MetaTextProps) => (
  <>
    <p className={"text-zinc-400"}>{label}</p>
    <p>{value}</p>
  </>
);
