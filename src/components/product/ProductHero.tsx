import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import Link from "next/link";

type ProductHeroProps = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  icon?: string;
  className?: string;
};

export default function ProductHero({
  eyebrow = "Product",
  title,
  highlight,
  description,
  primaryCta = { label: "Get started", href: "/contact" },
  secondaryCta = { label: "Read docs", href: "/docs" },
  icon,
  className,
}: ProductHeroProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_30%_0%,rgba(253,54,110,0.12)_0%,transparent_55%)] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />

      <div className="relative p-8 sm:p-10 lg:p-12">
        <div className="flex items-start gap-4">
          {icon && (
            <div className="w-12 h-12 rounded-2xl bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center text-2xl shrink-0">
              {icon}
            </div>
          )}
          <div className="space-y-4">
            <p className="text-brand-pink text-xs font-semibold uppercase tracking-widest">
              {eyebrow}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-white">
              {title}{" "}
              {highlight ? <span className="gradient-text">{highlight}</span> : null}
            </h1>

            <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href={primaryCta.href}>
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  {primaryCta.label}
                </Button>
              </Link>
              <Link href={secondaryCta.href}>
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  {secondaryCta.label}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

