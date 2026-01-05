import { cn } from "@/lib/cn";

export const ProgressBar = ({ value, color }: { value: number; color?: string }) => (
  <div className="h-2 w-full rounded-full bg-white/10">
    <div
      className={cn("h-2 rounded-full")}
      style={{ width: `${Math.min(Math.max(value, 0), 100)}%`, backgroundColor: color ?? "#7c5cff" }}
    />
  </div>
);
