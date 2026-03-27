import CodeBlock from "@/components/ui/CodeBlock";

type Token = {
  text: string;
  type:
    | "keyword"
    | "string"
    | "comment"
    | "function"
    | "param"
    | "var"
    | "number"
    | "plain";
};

export type ProductCodeTab = {
  id: string;
  label: string;
  filename?: string;
  lines: { indent?: number; tokens: Token[] }[];
};

type ProductCodeBlockProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  tabs: ProductCodeTab[];
};

export default function ProductCodeBlock({
  id,
  eyebrow = "Quickstart",
  title,
  description,
  tabs,
}: ProductCodeBlockProps) {
  return (
    <div id={id} className="scroll-mt-28">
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

      <div className="mt-8">
        <CodeBlock tabs={tabs} />
      </div>
    </div>
  );
}

