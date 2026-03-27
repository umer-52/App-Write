import { cn } from "@/lib/utils";

export type ProductFeature = {
  title: string;
  description: string;
  icon?: string;
};

type ProductFeatureSectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  features: ProductFeature[];
  className?: string;
};

export default function ProductFeatureSection({
  id,
  eyebrow = "Features",
  title,
  description,
  features,
  className,
}: ProductFeatureSectionProps) {
  return (
    <div id={id} className={cn("scroll-mt-28", className)}>
      <div className="max-w-2xl space-y-4">
        <p className="text-brand-pink text-xs font-semibold uppercase tracking-widest">
          {eyebrow}
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
          {title}
        </h2>
        {description ? (
          <p className="text-white/50 text-lg leading-relaxed">{description}</p>
        ) : null}
      </div>

      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {features.map((f) => (
          <div
            key={f.title}
            className={cn(
              "rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-6",
              "transition duration-300 hover:border-white/[0.14] hover:bg-white/[0.04]"
            )}
          >
            <div className="flex items-start gap-4">
              {f.icon ? (
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-lg shrink-0">
                  {f.icon}
                </div>
              ) : null}
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-white">{f.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{f.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

