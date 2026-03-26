import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export type GlassCardProps = {
  size?: "sm" | "md" | "lg";
  blurIntensity?: "low" | "medium" | "high";
  colorTint?: "white" | "primary" | "accent";
  children: React.ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

const sizeClasses = {
  sm: "rounded-xl p-4 sm:p-5",
  md: "rounded-2xl p-5 sm:p-6",
  lg: "rounded-3xl p-6 sm:p-8",
};

const blurClasses = {
  low: "backdrop-blur-sm md:backdrop-blur-md",
  medium: "backdrop-blur-md md:backdrop-blur-lg",
  high: "backdrop-blur-md md:backdrop-blur-xl",
};

const tintClasses = {
  white: "bg-white/[0.04] border-white/[0.10]",
  primary: "bg-primary/[0.08] border-primary/25",
  accent: "bg-accent/[0.08] border-accent/25",
};

export default function GlassCard({
  size = "md",
  blurIntensity = "medium",
  colorTint = "white",
  children,
  className,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative border shadow-soft",
        sizeClasses[size],
        blurClasses[blurIntensity],
        tintClasses[colorTint],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
