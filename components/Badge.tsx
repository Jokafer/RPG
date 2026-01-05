import { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const toneStyles = {
  neutral: "bg-white/10 text-white",
  accent: "bg-accentSoft text-accent",
  success: "bg-success/20 text-success",
  warning: "bg-warning/20 text-warning",
  danger: "bg-danger/20 text-danger"
};

type BadgeProps = ComponentProps<"span"> & {
  tone?: keyof typeof toneStyles;
};

export const Badge = ({ className, tone = "neutral", ...props }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
      toneStyles[tone],
      className
    )}
    {...props}
  />
);
