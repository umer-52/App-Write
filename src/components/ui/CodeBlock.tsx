/* eslint-disable react/no-array-index-key */
"use client";

import { cn } from "@/lib/utils";
import { useEffect, useMemo, useState } from "react";

interface CodeLine {
  indent?: number;
  tokens: { text: string; type: "keyword" | "string" | "comment" | "function" | "param" | "var" | "number" | "plain" }[];
}

interface CodeBlockProps {
  lines?: CodeLine[];
  filename?: string;
  tabs?: { id: string; label: string; filename?: string; lines: CodeLine[] }[];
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

export default function CodeBlock({ lines, filename, tabs = [], className }: CodeBlockProps) {
  const hasTabs = tabs.length > 0 && !lines;
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id ?? "");

  useEffect(() => {
    if (!hasTabs) return;
    if (!tabs.find((t) => t.id === activeTabId)) {
      setActiveTabId(tabs[0]?.id ?? "");
    }
  }, [activeTabId, hasTabs, tabs]);

  const activeTab = useMemo(() => {
    if (!hasTabs) return null;
    return tabs.find((t) => t.id === activeTabId) ?? tabs[0] ?? null;
  }, [activeTabId, hasTabs, tabs]);

  const resolvedLines = useMemo(() => {
    if (hasTabs) return activeTab?.lines ?? [];
    return lines ?? [];
  }, [activeTab, hasTabs, lines]);

  const resolvedFilename = useMemo(() => {
    if (hasTabs) return activeTab?.filename;
    return filename;
  }, [activeTab, filename, hasTabs]);

  const plainText = useMemo(() => {
    return resolvedLines
      .map((line) => {
        const pad = " ".repeat((line.indent ?? 0) * 2);
        const content = line.tokens.map((t) => t.text).join("");
        return `${pad}${content}`.replace(/\s+$/, "");
      })
      .join("\n");
  }, [resolvedLines]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(plainText);
    } catch {
      // no-op: clipboard may be blocked in some browsers/contexts
    }
  }

  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden border border-white/[0.08] bg-[#0d1117] font-mono text-sm",
        className
      )}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.04] border-b border-white/[0.06]">
        <div className="flex gap-1.5" aria-hidden>
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex-1 min-w-0 flex items-center justify-center">
          {resolvedFilename ? (
            <span className="text-xs text-white/30 truncate">{resolvedFilename}</span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={copy}
          className="text-xs px-2.5 py-1 rounded-lg border border-white/[0.10] bg-white/[0.03] text-white/60 hover:text-white hover:bg-white/[0.06] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40"
          aria-label="Copy code"
        >
          Copy
        </button>
      </div>

      {/* Tabs */}
      {hasTabs && tabs.length > 1 ? (
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.06] bg-white/[0.02] overflow-x-auto no-scrollbar">
          {tabs.map((t) => {
            const active = t.id === activeTabId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTabId(t.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40",
                  active
                    ? "bg-brand-pink/20 text-white border border-brand-pink/30"
                    : "bg-white/[0.03] text-white/55 border border-white/[0.08] hover:text-white hover:bg-white/[0.05]"
                )}
                aria-pressed={active}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Code */}
      <div className="p-5 space-y-1 overflow-x-auto">
        {resolvedLines.map((line, i) => (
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
