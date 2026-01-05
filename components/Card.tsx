import { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const Card = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    className={cn(
      "rounded-3xl border border-white/10 bg-card p-6 shadow-card",
      className
    )}
    {...props}
  />
);
