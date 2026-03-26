import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export default function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <header className={cn("text-center max-w-2xl mx-auto mb-14 space-y-4", className)}>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
        {title}
      </h1>
      {description ? (
        <p className="text-lg text-muted-foreground leading-relaxed">{description}</p>
      ) : null}
    </header>
  );
}
