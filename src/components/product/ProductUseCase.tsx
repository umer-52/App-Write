import { cn } from "@/lib/utils";

type ProductUseCaseProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: { title: string; description: string }[];
  className?: string;
};

export default function ProductUseCase({
  id,
  eyebrow = "Use cases",
  title,
  description,
  items,
  className,
}: ProductUseCaseProps) {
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

      <div className="mt-10 grid lg:grid-cols-3 gap-5">
        {items.map((it) => (
          <div
            key={it.title}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-6"
          >
            <h3 className="text-base font-semibold text-white">{it.title}</h3>
            <p className="mt-2 text-sm text-white/55 leading-relaxed">{it.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

