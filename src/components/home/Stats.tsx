"use client";

import { useEffect, useRef, useState } from "react";
import Section from "@/components/layout/Section";

const stats = [
  { value: 40000, suffix: "+", label: "GitHub Stars", icon: "⭐" },
  { value: 900, suffix: "+", label: "Contributors", icon: "👥" },
  { value: 25000, suffix: "+", label: "Community Members", icon: "💬" },
  { value: 4, suffix: "M+", label: "Monthly API Requests", icon: "⚡" },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const stepValue = end / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += stepValue;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-4xl sm:text-5xl font-extrabold text-white tabular-nums">
      {count.toLocaleString()}
      <span className="gradient-text">{suffix}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <Section className="bg-dark-400 relative overflow-hidden">
      {/* Background radial */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(253,54,110,0.07)_0%,transparent_70%)]" />

      <div className="relative z-10">
        <div className="text-center mb-14 space-y-3">
          <p className="text-brand-pink text-sm font-semibold uppercase tracking-widest">
            By the numbers
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Loved by developers{" "}
            <span className="gradient-text">worldwide</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-center group hover:border-brand-pink/20 transition-colors duration-300"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-pink/0 to-brand-pink/0 group-hover:from-brand-pink/5 transition-all duration-500 pointer-events-none" />

              <div className="text-3xl mb-3">{stat.icon}</div>
              <CountUp end={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-white/50 font-medium mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
