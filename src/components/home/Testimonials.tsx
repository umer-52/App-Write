"use client";

import { useRef, useEffect, useState } from "react";
import Section from "@/components/layout/Section";
import TestimonialCard from "@/components/ui/TestimonialCard";

const testimonials = [
  {
    quote:
      "Appwrite saves us weeks of backend work. We shipped our MVP in 3 days instead of 3 weeks — the Auth and Database APIs are incredibly clean and well-thought-out.",
    name: "Sarah Chen",
    role: "CTO",
    company: "Flowbit",
    rating: 5,
    accentGradient: "from-pink-500/50 to-purple-500/0",
  },
  {
    quote:
      "The developer experience is second to none. From local development to production, everything just works. The SDKs are a joy to use and the docs are exhaustive.",
    name: "Marcus Williams",
    role: "Lead Engineer",
    company: "Launchify",
    rating: 5,
    accentGradient: "from-cyan-500/50 to-blue-500/0",
  },
  {
    quote:
      "We replaced our entire Firebase setup with Appwrite in a weekend. Self-hosting gives us full control over data privacy — which our enterprise clients require.",
    name: "Priya Sharma",
    role: "Founder",
    company: "DataVault",
    rating: 5,
    accentGradient: "from-orange-500/50 to-pink-500/0",
  },
  {
    quote:
      "Realtime subscriptions in Appwrite are a game-changer. Building a collaborative whiteboard that syncs instantly was surprisingly straightforward.",
    name: "Tom Eriksson",
    role: "Product Engineer",
    company: "Collab.io",
    rating: 5,
    accentGradient: "from-green-500/50 to-cyan-500/0",
  },
  {
    quote:
      "The open-source community around Appwrite is exceptional. Every question I've had was answered in minutes, and the docs are genuinely top-tier.",
    name: "Aisha Ibrahim",
    role: "Full-Stack Developer",
    company: "NativeApps",
    rating: 5,
    accentGradient: "from-purple-500/50 to-pink-500/0",
  },
  {
    quote:
      "Functions let us run complex server-side logic without managing infrastructure. Triggering them via database events is a pattern I use daily now.",
    name: "Daniel Park",
    role: "Backend Engineer",
    company: "CloudStack",
    rating: 5,
    accentGradient: "from-blue-500/50 to-purple-500/0",
  },
  {
    quote:
      "Migrating from Supabase to Appwrite was seamless. The permission system is far more flexible, and we haven't looked back since.",
    name: "Leila Fernandez",
    role: "Engineering Manager",
    company: "ShipFast",
    rating: 5,
    accentGradient: "from-pink-500/50 to-orange-500/0",
  },
  {
    quote:
      "We went from concept to production in two weeks — auth, database, file storage, all handled. The SDK auto-generates types which saved us 40% of boilerplate.",
    name: "James O'Brien",
    role: "Solo Founder",
    company: "Indie Tools",
    rating: 5,
    accentGradient: "from-cyan-500/50 to-green-500/0",
  },
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll loop
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animFrame: number;
    const speed = 0.5; // px per frame

    const tick = () => {
      if (!isPaused && el) {
        el.scrollLeft += speed;
        // Reset seamlessly when reaching the halfway point (duplicated content)
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      animFrame = requestAnimationFrame(tick);
    };

    animFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame);
  }, [isPaused]);

  const doubled = [...testimonials, ...testimonials];

  return (
    <Section className="bg-dark-400 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(124,58,237,0.06)_0%,transparent_60%)] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-14 space-y-4">
        <p className="text-brand-pink text-sm font-semibold uppercase tracking-widest">
          Testimonials
        </p>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Developers{" "}
          <span className="gradient-text">love Appwrite</span>
        </h2>
        <p className="text-white/50 text-lg">
          Don&apos;t take our word for it — here&apos;s what builders around the world are saying.
        </p>
      </div>

      {/* ── Horizontal scroll carousel ── */}
      <div className="relative z-10">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-dark-400 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-dark-400 to-transparent z-20 pointer-events-none" />

        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-5 overflow-x-auto no-scrollbar py-2"
        >
          {doubled.map((t, i) => (
            <TestimonialCard
              key={`${t.name}-${i}`}
              quote={t.quote}
              name={t.name}
              role={t.role}
              company={t.company}
              rating={t.rating}
              accentGradient={t.accentGradient}
              className="shrink-0 w-[340px]"
            />
          ))}
        </div>
      </div>

      {/* Pause hint */}
      <p className="relative z-10 text-center text-xs text-white/20 mt-6">
        Hover to pause · Scroll to browse
      </p>
    </Section>
  );
}
