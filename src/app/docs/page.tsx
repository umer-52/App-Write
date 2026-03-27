"use client";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Boxes,
  Braces,
  Cloud,
  Cpu,
  Database,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Globe,
  GraduationCap,
  LayoutGrid,
  LifeBuoy,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";

export default function DocsPage() {
  const codeRef = useRef<HTMLDivElement | null>(null);
  const [codeIndex, setCodeIndex] = useState(0);

  const codeCards = useMemo(
    () => [
      {
        icon: Zap,
        title: "Get started in minutes",
        description: "Initialize your project and call your first API from the SDK.",
        gradient:
          "bg-[radial-gradient(ellipse_100%_70%_at_0%_0%,rgba(253,54,110,0.22)_0%,transparent_60%),linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.03)_100%)]",
      },
      {
        icon: Shield,
        title: "Secure by default",
        description: "Learn permissions, sessions, and patterns for production apps.",
        gradient:
          "bg-[radial-gradient(ellipse_100%_70%_at_0%_0%,rgba(6,182,212,0.20)_0%,transparent_60%),linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.03)_100%)]",
      },
      {
        icon: Database,
        title: "Query data",
        description: "Write queries and shape responses with a consistent API surface.",
        gradient:
          "bg-[radial-gradient(ellipse_100%_70%_at_0%_0%,rgba(124,58,237,0.18)_0%,transparent_60%),linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.03)_100%)]",
      },
    ],
    []
  );

  function scrollToCard(nextIndex: number) {
    const el = codeRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(codeCards.length - 1, nextIndex));
    const target = el.querySelector<HTMLElement>(`[data-code-card="${clamped}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      setCodeIndex(clamped);
    }
  }

  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(6,182,212,0.06)_0%,transparent_60%)] pointer-events-none" />

      <Container className="relative z-10 py-[36px] lg:py-[44px]">
        {/* Header (left-aligned, compact) */}
        <header className="max-w-[720px] space-y-[8px] pt-[64px]">
          <div>
            <Badge variant="cyan" className="px-[10px] py-[4px]">
              New MCP Server
            </Badge>
          </div>
          <h1 className="text-[40px] leading-[48px] tracking-tight font-medium text-white">
            Docs
          </h1>
          <p className="text-[16px] leading-[24px] text-white/60 max-w-[640px]">
            Explore quickstarts, core APIs, and platform capabilities. Everything is designed to
            stay consistent across SDKs and self-hosted installs.
          </p>
          <div className="pt-[2px]">
            <Link href="/docs">
              <Button size="lg" variant="primary" className="gap-[8px]">
                Quickstart guides
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Button>
            </Link>
          </div>
        </header>

        {/* Tech icon row */}
        <section className="mt-[20px]" aria-label="Technologies">
          <div className="flex flex-wrap items-center gap-[10px]">
            {[
              { label: "Next.js", icon: LayoutGrid },
              { label: "React", icon: Braces },
              { label: "Node.js", icon: Terminal },
              { label: "Deno", icon: Cpu },
              { label: "Cloud", icon: Cloud },
              { label: "Edge", icon: Globe },
            ].map((t) => (
              <div
                key={t.label}
                className="inline-flex items-center gap-[8px] rounded-xl border border-white/10 bg-white/5 backdrop-blur-md px-[10px] py-[8px] text-white/70"
                aria-label={t.label}
              >
                <t.icon className="w-[16px] h-[16px] opacity-60" aria-hidden />
                <span className="text-[13px] font-medium opacity-60">{t.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Show me some code */}
        <section className="mt-[28px]">
          <div className="flex items-center justify-between gap-[12px]">
            <h2 className="text-[16px] font-semibold text-white tracking-tight">
            Show me some code
            </h2>
            <div className="hidden sm:flex items-center gap-[8px]">
              <button
                type="button"
                onClick={() => scrollToCard(codeIndex - 1)}
                className={cn(
                  "h-[32px] w-[32px] inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 backdrop-blur-md transition",
                  "hover:bg-white/10 hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                )}
                aria-label="Previous"
              >
                <ChevronLeft className="w-[16px] h-[16px] text-white/70" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(codeIndex + 1)}
                className={cn(
                  "h-[32px] w-[32px] inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 backdrop-blur-md transition",
                  "hover:bg-white/10 hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                )}
                aria-label="Next"
              >
                <ChevronRight className="w-[16px] h-[16px] text-white/70" aria-hidden />
              </button>
            </div>
          </div>

          {/* Horizontal scroll with partial overflow */}
          <div className="mt-[12px] -mx-[24px] sm:-mx-[32px] lg:-mx-[40px]">
            <div
              ref={codeRef}
              className="flex gap-[12px] overflow-x-auto no-scrollbar px-[24px] sm:px-[32px] lg:px-[40px] pb-[2px]"
            >
              {codeCards.map((c, idx) => (
                <Card
                  key={c.title}
                  hover
                  className={cn(
                    "shrink-0 p-[18px]",
                    "w-[300px] sm:w-[340px] md:w-[360px]",
                    c.gradient
                  )}
                  data-code-card={idx}
                >
                  <div className="flex flex-col items-start gap-[12px]">
                    <div className="w-[42px] h-[42px] rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center">
                      <c.icon className="w-[18px] h-[18px] text-white/80" aria-hidden />
                    </div>
                    <div className="space-y-[6px]">
                      <p className="text-[14px] font-semibold text-white">{c.title}</p>
                      <p className="text-[13px] leading-[20px] text-white/60">{c.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
              <div className="shrink-0 w-[20px]" aria-hidden />
            </div>
          </div>
        </section>

        {/* Explore capabilities (stacked list, not grid) */}
        <section className="mt-[28px]">
          <h2 className="text-[16px] font-semibold text-white tracking-tight">
            Explore capabilities
          </h2>
          <div className="mt-[12px] space-y-[8px]">
            {[
              { icon: Shield, title: "Authentication", desc: "Sessions, OAuth, magic links, OTP, and secure account flows." },
              { icon: Database, title: "Databases", desc: "Collections, documents, queries, permissions, and realtime subscriptions." },
              { icon: Boxes, title: "Storage", desc: "Buckets, file access, previews, transforms, and delivery patterns." },
              { icon: Terminal, title: "Functions", desc: "Deploy and run server-side code with events, HTTP, and schedules." },
              { icon: GitBranch, title: "Realtime", desc: "Subscribe to events and keep clients in sync without polling." },
            ].map((it) => (
              <Card key={it.title} hover className="w-full px-[16px] py-[12px]">
                <div className="flex items-start gap-[14px]">
                  <div className="w-[36px] h-[36px] rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shrink-0">
                    <it.icon className="w-[16px] h-[16px] text-white/80" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-white">{it.title}</p>
                    <p className="mt-[2px] text-[13px] leading-[20px] text-white/60">
                      {it.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Build faster with AI */}
        <section className="mt-[28px]">
          <h2 className="text-[16px] font-semibold text-white tracking-tight">
            Build faster with AI
          </h2>
          <div className="mt-[12px] space-y-[8px]">
            {[
              { label: "Claude Desktop", icon: Sparkles },
              { label: "Cursor", icon: Sparkles },
              { label: "VS Code", icon: Sparkles },
              { label: "Terminal agents", icon: Sparkles },
            ].map((tool) => (
              <Card key={tool.label} hover className="px-[14px] py-[10px]">
                <div className="flex items-center justify-between gap-[12px]">
                  <div className="flex items-center gap-[12px] min-w-0">
                    <div className="w-[32px] h-[32px] rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shrink-0">
                      <tool.icon className="w-[16px] h-[16px] text-white/80" aria-hidden />
                    </div>
                    <p className="text-[13px] font-semibold text-white truncate">
                      {tool.label}
                    </p>
                  </div>
                  <ArrowRight className="w-[16px] h-[16px] text-white/35 shrink-0" aria-hidden />
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Integrations */}
        <section className="mt-[28px]">
          <h2 className="text-[16px] font-semibold text-white tracking-tight">
            Explore ways to integrate
          </h2>
          <div className="mt-[12px] space-y-[8px]">
            {[
              { icon: GraduationCap, title: "SDKs", desc: "Typed SDKs for your stack with a consistent API surface." },
              { icon: Braces, title: "REST API", desc: "Build with HTTP endpoints and server-to-server integrations." },
              { icon: Braces, title: "GraphQL", desc: "Query documents and data with GraphQL tooling." },
              { icon: GitBranch, title: "Realtime", desc: "Subscribe to events for live UI experiences." },
            ].map((it) => (
              <Card key={it.title} hover className="px-[16px] py-[12px]">
                <div className="flex items-start gap-[14px]">
                  <div className="w-[36px] h-[36px] rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shrink-0">
                    <it.icon className="w-[16px] h-[16px] text-white/80" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-white">{it.title}</p>
                    <p className="mt-[2px] text-[13px] leading-[20px] text-white/60">
                      {it.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Migration */}
        <section className="mt-[28px] pb-[28px]">
          <h2 className="text-[16px] font-semibold text-white tracking-tight">
            Migrate to Clikkle
          </h2>
          <div className="mt-[12px] space-y-[8px]">
            {[
              { icon: LifeBuoy, title: "Firebase", desc: "Move auth, data, and storage with clear, incremental steps." },
              { icon: LifeBuoy, title: "Supabase", desc: "Translate schemas, permissions, and client code patterns." },
              { icon: LifeBuoy, title: "Custom backend", desc: "Adopt the platform gradually without a big-bang rewrite." },
            ].map((it) => (
              <Card key={it.title} hover className="px-[16px] py-[12px]">
                <div className="flex items-start justify-between gap-[14px]">
                  <div className="flex items-start gap-[14px] min-w-0">
                    <div className="w-[36px] h-[36px] rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shrink-0">
                      <it.icon className="w-[16px] h-[16px] text-white/80" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-white">{it.title}</p>
                      <p className="mt-[2px] text-[13px] leading-[20px] text-white/60">
                        {it.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-[16px] h-[16px] text-white/35 shrink-0" aria-hidden />
                </div>
              </Card>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
