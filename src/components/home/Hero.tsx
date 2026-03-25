"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Badge from "@/components/ui/Badge";

/* ─── Animated number counter ─── */
function AnimatedCount({ to, duration = 1500 }: { to: number; duration?: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const steps = 40;
    const step = to / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += step;
      if (cur >= to) { setVal(to); clearInterval(t); }
      else setVal(Math.floor(cur));
    }, duration / steps);
    return () => clearInterval(t);
  }, [to, duration]);
  return <>{val.toLocaleString()}</>;
}

/* ─── Right-side UI Mockup ─── */
function DashboardMockup() {
  const [active, setActive] = useState(0);

  const activities = [
    { icon: "🔐", label: "New user signed up", time: "just now",  color: "bg-brand-pink/15 text-brand-pink" },
    { icon: "📄", label: "Document created",   time: "2s ago",   color: "bg-purple-500/15 text-purple-400" },
    { icon: "📦", label: "File uploaded",       time: "5s ago",   color: "bg-cyan-500/15 text-cyan-400" },
    { icon: "⚡", label: "Function executed",   time: "12s ago",  color: "bg-orange-400/15 text-orange-300" },
    { icon: "💬", label: "Push notification sent", time: "18s ago", color: "bg-green-500/15 text-green-400" },
  ];

  // Cycle active activity every 2s
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % activities.length), 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative w-full max-w-[520px] mx-auto lg:mx-0">
      {/* Outer glow */}
      <div className="absolute -inset-6 bg-gradient-to-br from-brand-pink/20 via-purple-600/15 to-cyan-500/10 rounded-3xl blur-3xl opacity-70 animate-glow-pulse pointer-events-none" />

      {/* Main glass card */}
      <div className="relative rounded-2xl border border-white/[0.10] bg-white/[0.04] backdrop-blur-xl shadow-[0_32px_64px_rgba(0,0,0,0.5)] overflow-hidden">

        {/* ── Card header: window chrome ── */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.07] bg-white/[0.03]">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-auto text-xs text-white/25 font-mono">console.appwrite.io</span>
        </div>

        <div className="p-5 space-y-4">
          {/* ── Top: 3 metric mini-cards ── */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Monthly Users",  value: 24817, suffix: "", icon: "👥", color: "text-brand-pink" },
              { label: "API Requests",   value: 1200000, suffix: "", icon: "⚡", color: "text-purple-400" },
              { label: "Storage Used",   value: 4, suffix: " GB", icon: "📦", color: "text-cyan-400" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl bg-white/[0.05] border border-white/[0.07] p-3 space-y-1.5"
              >
                <p className="text-lg">{m.icon}</p>
                <p className={`text-base font-bold tabular-nums ${m.color}`}>
                  <AnimatedCount to={m.value} />
                  {m.suffix}
                </p>
                <p className="text-[10px] text-white/35 leading-tight">{m.label}</p>
              </div>
            ))}
          </div>

          {/* ── Activity feed ── */}
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.05]">
              <span className="text-xs font-semibold text-white/50 uppercase tracking-wider">Live Activity</span>
              <span className="flex items-center gap-1.5 text-[10px] text-green-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {activities.map((a, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 px-4 py-2.5 transition-colors duration-500 ${
                    i === active ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 ${a.color}`}>
                    {a.icon}
                  </span>
                  <span className="text-xs text-white/65 flex-1 truncate">{a.label}</span>
                  <span className="text-[10px] text-white/25 shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Bottom: SDK snippet ── */}
          <div className="rounded-xl bg-[#0d1117] border border-white/[0.07] p-3 font-mono text-xs leading-relaxed">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-white/20 text-[10px]">quickstart.js</span>
              <span className="ml-auto text-[10px] bg-green-500/15 text-green-400 px-2 py-0.5 rounded-full">● connected</span>
            </div>
            <p>
              <span className="text-pink-400">const </span>
              <span className="text-cyan-300">client</span>
              <span className="text-white/60"> = </span>
              <span className="text-pink-400">new </span>
              <span className="text-green-400">Client</span>
              <span className="text-white/60">()</span>
            </p>
            <p className="pl-4">
              <span className="text-white/40">.</span>
              <span className="text-green-400">setEndpoint</span>
              <span className="text-white/60">(</span>
              <span className="text-yellow-300">&quot;https://cloud.appwrite.io&quot;</span>
              <span className="text-white/60">)</span>
            </p>
            <p className="pl-4">
              <span className="text-white/40">.</span>
              <span className="text-green-400">setProject</span>
              <span className="text-white/60">(</span>
              <span className="text-yellow-300">&quot;my-app&quot;</span>
              <span className="text-white/60">);</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Floating badge: Response time ── */}
      <div className="absolute -bottom-5 -left-5 flex items-center gap-2.5 bg-dark-100/90 backdrop-blur-xl border border-white/[0.10] rounded-2xl px-4 py-2.5 shadow-glass animate-float">
        <div className="w-9 h-9 rounded-xl bg-brand-pink/15 flex items-center justify-center text-lg">⚡</div>
        <div>
          <p className="text-[10px] text-white/35">Response time</p>
          <p className="text-sm font-bold text-white">~12 ms</p>
        </div>
      </div>

      {/* ── Floating badge: Users online ── */}
      <div className="absolute -top-5 -right-3 flex items-center gap-2 bg-dark-100/90 backdrop-blur-xl border border-white/[0.10] rounded-2xl px-3 py-2 shadow-glass animate-float-slow">
        <div className="flex -space-x-1.5">
          {["🧑", "👩", "🧑‍💻"].map((e, i) => (
            <span key={i} className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs">
              {e}
            </span>
          ))}
        </div>
        <p className="text-xs font-semibold text-white">+2.4k online</p>
      </div>
    </div>
  );
}

/* ─── Hero Section ─── */
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">

      {/* ── Layered background ── */}
      <div className="absolute inset-0 bg-dark-400" />
      {/* Primary radial glow – top center pink */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_65%_at_50%_-5%,rgba(253,54,110,0.20)_0%,transparent_65%)]" />
      {/* Secondary – bottom-left cyan */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_10%_90%,rgba(6,182,212,0.08)_0%,transparent_55%)]" />
      {/* Tertiary – bottom-right purple */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_90%_80%,rgba(124,58,237,0.10)_0%,transparent_55%)]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Floating blurred orbs */}
      <div className="absolute top-1/3 left-[-8rem] w-80 h-80 bg-brand-pink/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-6rem] w-96 h-96 bg-purple-700/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left: Text content ── */}
          <div className="space-y-8 animate-fade-up text-center lg:text-left">

            {/* Eyebrow badge */}
            <div className="inline-flex lg:flex">
              <Badge variant="pink" className="gap-2 text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-pink" />
                </span>
                Open-source · Now with Messaging API
              </Badge>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05]">
                <span className="text-white">Your backend,</span>
                <br />
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #fd366e 0%, #fe9458 100%)",
                  }}
                >
                  minus the hassle.
                </span>
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-white/55 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Appwrite gives your team all the core APIs needed to build any
              product — authentication, databases, storage, functions and more —
              in one open-source platform.
            </p>

            {/* Social proof micro-line */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-white/35">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-semibold text-white/55">40K+</span> GitHub stars
              </span>
              <span className="text-white/20 hidden sm:inline">·</span>
              <span><span className="font-semibold text-white/55">900+</span> contributors</span>
              <span className="text-white/20 hidden sm:inline">·</span>
              <span><span className="font-semibold text-white/55">500K+</span> developers</span>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              {/* Primary */}
              <Link
                href="#"
                className="group relative inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-base font-semibold text-white rounded-xl overflow-hidden transition-all duration-200 active:scale-[0.97] shadow-[0_0_20px_rgba(253,54,110,0.35)] hover:shadow-[0_0_32px_rgba(253,54,110,0.55)]"
                style={{ background: "linear-gradient(135deg,#fd366e 0%,#d42a5f 100%)" }}
              >
                {/* Shimmer sweep on hover */}
                <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12" />
                Start building for free
                <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>

              {/* Secondary */}
              <Link
                href="#"
                className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-base font-semibold text-white/70 hover:text-white rounded-xl border border-white/[0.12] hover:border-white/25 hover:bg-white/[0.06] transition-all duration-200 active:scale-[0.97]"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                Star on GitHub
                <span className="text-xs text-white/30 group-hover:text-white/50 transition-colors">40K ★</span>
              </Link>
            </div>
          </div>

          {/* ── Right: Dashboard mockup ── */}
          <div className="animate-fade-up [animation-delay:150ms] [animation-fill-mode:both]">
            <DashboardMockup />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40 hover:opacity-70 transition-opacity animate-bounce">
        <span className="text-[11px] text-white/60 tracking-wider uppercase">Scroll</span>
        <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
