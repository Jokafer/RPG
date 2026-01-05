import { ReactNode } from "react";

export const EmptyState = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) => (
  <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/10 bg-white/5 px-6 py-10 text-center">
    <p className="text-sm font-semibold">{title}</p>
    {subtitle ? <p className="text-xs text-muted">{subtitle}</p> : null}
    {action}
  </div>
);
