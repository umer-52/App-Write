"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface FeatureCardProps extends HTMLAttributes<HTMLDivElement> {
  icon: string;
  title: string;
  description: string;
  badge?: string;
  accentColor?: "pink" | "purple" | "cyan" | "orange" | "green" | "red";
  className?: string;
}

const accents = {
  pink: {
    iconBg: "bg-brand-pink/10 border-brand-pink/20",
    iconText: "text-brand-pink",
    badgeBg: "bg-brand-pink/10 text-brand-pink",
    hoverBorder: "group-hover:border-brand-pink/30",
    glowFrom: "group-hover:from-brand-pink/[0.06]",
    line: "from-brand-pink/60 to-brand-pink/0",
  },
  purple: {
    iconBg: "bg-purple-500/10 border-purple-500/20",
    iconText: "text-purple-400",
    badgeBg: "bg-purple-500/10 text-purple-400",
    hoverBorder: "group-hover:border-purple-500/30",
    glowFrom: "group-hover:from-purple-500/[0.06]",
    line: "from-purple-500/60 to-purple-500/0",
  },
  cyan: {
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    iconText: "text-cyan-400",
    badgeBg: "bg-cyan-500/10 text-cyan-400",
    hoverBorder: "group-hover:border-cyan-500/30",
    glowFrom: "group-hover:from-cyan-500/[0.06]",
    line: "from-cyan-500/60 to-cyan-500/0",
  },
  orange: {
    iconBg: "bg-orange-400/10 border-orange-400/20",
    iconText: "text-orange-300",
    badgeBg: "bg-orange-400/10 text-orange-300",
    hoverBorder: "group-hover:border-orange-400/30",
    glowFrom: "group-hover:from-orange-400/[0.06]",
    line: "from-orange-400/60 to-orange-400/0",
  },
  green: {
    iconBg: "bg-green-500/10 border-green-500/20",
    iconText: "text-green-400",
    badgeBg: "bg-green-500/10 text-green-400",
    hoverBorder: "group-hover:border-green-500/30",
    glowFrom: "group-hover:from-green-500/[0.06]",
    line: "from-green-500/60 to-green-500/0",
  },
  red: {
    iconBg: "bg-red-500/10 border-red-500/20",
    iconText: "text-red-400",
    badgeBg: "bg-red-500/10 text-red-400",
    hoverBorder: "group-hover:border-red-500/30",
    glowFrom: "group-hover:from-red-500/[0.06]",
    line: "from-red-500/60 to-red-500/0",
  },
};

export default function FeatureCard({
  icon,
  title,
  description,
  badge,
  accentColor = "pink",
  className,
  ...props
}: FeatureCardProps) {
  const a = accents[accentColor];

  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm overflow-hidden",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_8px_40px_rgba(0,0,0,0.35)]",
        a.hoverBorder,
        className
      )}
      {...props}
    >
      {/* ── Top gradient accent line ── */}
      <div className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r", a.line)} />

      {/* ── Inner gradient glow on hover ── */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-b from-transparent to-transparent transition-all duration-500 pointer-events-none",
          a.glowFrom
        )}
      />

      {/* ── Subtle inner light ── */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 p-6 space-y-4">
        {/* Icon + badge row */}
        <div className="flex items-start justify-between">
          <div
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center text-2xl border transition-transform duration-300 group-hover:scale-110",
              a.iconBg
            )}
          >
            {icon}
          </div>
          {badge && (
            <span className={cn("text-[11px] font-semibold px-2.5 py-1 rounded-full", a.badgeBg)}>
              {badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white group-hover:text-white transition-colors duration-200">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/60 transition-colors duration-200">
          {description}
        </p>

        {/* Arrow link */}
        <div className="flex items-center gap-1.5 text-sm font-medium text-white/25 group-hover:text-brand-pink transition-colors duration-200 pt-1">
          Learn more
          <svg
            className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
