import { cn } from "@/lib/utils";

interface CodeLine {
  indent?: number;
  tokens: { text: string; type: "keyword" | "string" | "comment" | "function" | "param" | "var" | "number" | "plain" }[];
}

interface CodeBlockProps {
  lines: CodeLine[];
  filename?: string;
  className?: string;
}

const tokenColors: Record<string, string> = {
  keyword: "text-pink-400",
  string: "text-yellow-300",
  comment: "text-slate-500 italic",
  function: "text-green-400",
  param: "text-orange-300",
  var: "text-cyan-300",
  number: "text-purple-400",
  plain: "text-slate-200",
};

export default function CodeBlock({ lines, filename, className }: CodeBlockProps) {
  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden border border-white/[0.08] bg-[#0d1117] font-mono text-sm",
        className
      )}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.04] border-b border-white/[0.06]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        {filename && (
          <span className="ml-2 text-xs text-white/30 flex-1 text-center">
            {filename}
          </span>
        )}
      </div>

      {/* Code */}
      <div className="p-5 space-y-1 overflow-x-auto">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            {/* Line number */}
            <span className="select-none text-white/20 w-8 shrink-0 text-right mr-4 text-xs leading-6">
              {i + 1}
            </span>
            {/* Content */}
            <span
              className="leading-6 whitespace-pre"
              style={{ paddingLeft: `${(line.indent || 0) * 16}px` }}
            >
              {line.tokens.map((token, j) => (
                <span key={j} className={tokenColors[token.type]}>
                  {token.text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
