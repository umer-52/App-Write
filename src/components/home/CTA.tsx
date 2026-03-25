"use client";

import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden isolate">

      {/* ── Layered gradient background ── */}
      <div className="absolute inset-0 bg-dark-400" />
      {/* Primary pink radial – bottom center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_110%,rgba(253,54,110,0.28)_0%,transparent_55%)]" />
      {/* Secondary purple – top-right */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_85%_10%,rgba(124,58,237,0.14)_0%,transparent_55%)]" />
      {/* Tertiary orange – top-left */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_15%,rgba(254,148,88,0.10)_0%,transparent_55%)]" />

      {/* Animated glow orbs */}
      <div className="absolute left-1/2 bottom-[-6rem] -translate-x-1/2 w-[600px] h-[300px] bg-brand-pink/15 rounded-full blur-[100px] animate-glow-pulse pointer-events-none" />
      <div className="absolute top-[-4rem] right-[10%] w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute top-1/2 left-[5%] w-48 h-48 bg-brand-orange/10 rounded-full blur-3xl animate-float pointer-events-none" />

      {/* Top/bottom accent lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-pink/40 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">

        {/* Icon spark */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-pink/15 border border-brand-pink/25 text-2xl mb-2 animate-bounce [animation-duration:3s]">
          🚀
        </div>

        {/* Headline */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
          <span className="text-white">Ready to </span>
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(135deg, #fd366e 0%, #fe9458 100%)" }}
          >
            ship faster?
          </span>
        </h2>

        {/* Supporting text */}
        <p className="text-lg sm:text-xl text-white/55 leading-relaxed max-w-xl mx-auto">
          Join 500,000+ developers building with Appwrite. 
          Start free — no credit card, no limits on learning.
        </p>

        {/* CTA button */}
        <div className="pt-2">
          <Link
            href="#"
            className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 text-lg font-semibold text-white rounded-2xl overflow-hidden transition-all duration-300 active:scale-[0.97] shadow-[0_0_30px_rgba(253,54,110,0.4)] hover:shadow-[0_0_50px_rgba(253,54,110,0.6)]"
            style={{ background: "linear-gradient(135deg, #fd366e 0%, #d42a5f 100%)" }}
          >
            {/* Shimmer sweep */}
            <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none" />

            {/* Pulsing ring */}
            <span className="absolute inset-0 rounded-2xl ring-2 ring-brand-pink/30 animate-ping opacity-20 pointer-events-none" />

            Start building for free
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2">
          {[
            { icon: "✓", text: "Free forever plan" },
            { icon: "✓", text: "SOC 2 certified" },
            { icon: "✓", text: "Open source" },
            { icon: "✓", text: "GDPR compliant" },
          ].map((item) => (
            <span
              key={item.text}
              className="flex items-center gap-1.5 text-sm text-white/35 font-medium"
            >
              <span className="text-brand-pink/60">{item.icon}</span>
              {item.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
