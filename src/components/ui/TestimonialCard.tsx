import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface TestimonialCardProps extends HTMLAttributes<HTMLDivElement> {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
  rating?: number;
  accentGradient?: string;
  className?: string;
}

export default function TestimonialCard({
  quote,
  name,
  role,
  company,
  avatar,
  rating = 5,
  accentGradient = "from-brand-pink/50 to-purple-500/0",
  className,
  ...props
}: TestimonialCardProps) {
  const initials = avatar || name.split(" ").map((n) => n[0]).join("");

  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm overflow-hidden",
        "transition-all duration-300 ease-out",
        "hover:bg-white/[0.06] hover:border-white/[0.14] hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(0,0,0,0.3)]",
        className
      )}
      {...props}
    >
      {/* Top gradient accent line */}
      <div className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r", accentGradient)} />

      {/* Inner glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10 p-6 space-y-4">
        {/* Star rating */}
        {rating > 0 && (
          <div className="flex gap-0.5">
            {Array.from({ length: rating }).map((_, i) => (
              <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        )}

        {/* Quote */}
        <blockquote className="text-sm text-white/65 leading-relaxed group-hover:text-white/75 transition-colors duration-300">
          &ldquo;{quote}&rdquo;
        </blockquote>

        {/* Divider */}
        <div className="h-px bg-white/[0.06]" />

        {/* Author */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-pink/15 border border-brand-pink/20 flex items-center justify-center text-xs font-bold text-brand-pink shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{name}</p>
            <p className="text-xs text-white/40 truncate">
              {role} · {company}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
