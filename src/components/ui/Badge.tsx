import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "pink" | "purple" | "cyan" | "orange" | "default";
  children: React.ReactNode;
  className?: string;
}

export default function Badge({
  variant = "default",
  children,
  className,
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "bg-white/8 text-white/70 border-white/10",
    pink:
      "bg-brand-pink/10 text-brand-pink border-brand-pink/30",
    purple:
      "bg-purple-500/10 text-purple-400 border-purple-500/30",
    cyan:
      "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    orange:
      "bg-orange-500/10 text-orange-400 border-orange-500/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
