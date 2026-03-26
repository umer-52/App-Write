"use client";

import Container from "@/components/ui/Container";
import PageHeader from "@/components/pages/PageHeader";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

const categories = [
  {
    name: "Get started",
    items: ["Installation", "Quick start", "API keys", "SDKs"],
  },
  {
    name: "Core APIs",
    items: ["Authentication", "Databases", "Storage", "Functions"],
  },
  {
    name: "Platform",
    items: ["Realtime", "Messaging", "Webhooks", "Permissions"],
  },
];

export default function DocsPage() {
  const [q, setQ] = useState("");
  const flat = useMemo(
    () =>
      categories.flatMap((c) => c.items.map((title) => ({ category: c.name, title }))),
    []
  );
  const filtered = useMemo(() => {
    if (!q.trim()) return flat;
    const s = q.toLowerCase();
    return flat.filter((x) => x.title.toLowerCase().includes(s));
  }, [flat, q]);

  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(6,182,212,0.06)_0%,transparent_60%)] pointer-events-none" />
      <Container className="relative z-10 py-24 lg:py-28">
        <PageHeader
          title="Documentation"
          description="Search topics and browse categories. This UI is a static shell — wire it to your docs search when ready."
        />

        <div className="max-w-xl mx-auto mb-14">
          <label htmlFor="docs-search" className="sr-only">
            Search documentation
          </label>
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/35 pointer-events-none"
              aria-hidden
            />
            <input
              id="docs-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search guides, API references, and tutorials…"
              aria-label="Search documentation"
              className="w-full rounded-xl border border-white/[0.1] bg-white/[0.04] pl-12 pr-4 py-3 text-sm text-white placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <section key={cat.name} aria-labelledby={`cat-${cat.name}`}>
              <h2
                id={`cat-${cat.name}`}
                className="text-xs font-semibold uppercase tracking-widest text-white/35 mb-4"
              >
                {cat.name}
              </h2>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className="w-full text-left rounded-lg px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {q.trim() ? (
          <section className="mt-12 max-w-2xl mx-auto" aria-live="polite">
            <h3 className="text-sm font-semibold text-white/50 mb-3">Results</h3>
            <ul className="space-y-2">
              {filtered.map((r) => (
                <li
                  key={`${r.category}-${r.title}`}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm"
                >
                  <span className="text-white/40">{r.category}</span>
                  <span className="mx-2 text-white/20">/</span>
                  <span className="text-white">{r.title}</span>
                </li>
              ))}
            </ul>
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground">No matches for your search.</p>
            ) : null}
          </section>
        ) : null}
      </Container>
    </div>
  );
}
