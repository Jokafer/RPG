import { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variantStyles = {
  primary: "bg-accent text-white hover:bg-[#6b4bff]",
  secondary: "bg-white/10 text-white hover:bg-white/20",
  ghost: "bg-transparent text-muted hover:text-white hover:bg-white/5",
  danger: "bg-danger/20 text-danger hover:bg-danger/40"
};

const sizeStyles = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-sm"
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
};

export const Button = ({
  className,
  variant = "secondary",
  size = "md",
  ...props
}: ButtonProps) => (
  <button
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-full border border-white/10 transition",
      variantStyles[variant],
      sizeStyles[size],
      className
    )}
    {...props}
  />
);
