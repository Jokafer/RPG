import { ReactNode } from "react";

export const SectionHeader = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) => (
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 className="text-lg font-semibold">{title}</h2>
      {subtitle ? <p className="text-xs text-muted">{subtitle}</p> : null}
    </div>
    {action}
  </div>
);
