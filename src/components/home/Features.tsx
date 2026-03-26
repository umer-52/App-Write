"use client";

import Section from "@/components/layout/Section";
import FeatureCard from "@/components/ui/FeatureCard";
import FadeIn from "@/components/motion/FadeIn";

const features = [
  {
    icon: "🔐",
    accentColor: "pink" as const,
    title: "Authentication",
    description:
      "Support for 30+ sign-in methods including email/password, OAuth providers, magic links, and phone OTP — all in a few lines of code.",
    badge: "30+ providers",
  },
  {
    icon: "🗄️",
    accentColor: "purple" as const,
    title: "Databases",
    description:
      "Flexible NoSQL database with powerful real-time subscriptions, complex queries, relationships, and automatic REST/GraphQL APIs.",
    badge: "Real-time ready",
  },
  {
    icon: "📦",
    accentColor: "cyan" as const,
    title: "Storage",
    description:
      "Manage files with built-in image transformation, video processing, CDN delivery, and fine-grained permission controls.",
    badge: "CDN powered",
  },
  {
    icon: "⚡",
    accentColor: "orange" as const,
    title: "Functions",
    description:
      "Deploy and execute server-side code in 30+ runtimes. Trigger functions from events, HTTP requests, or scheduled cron jobs.",
    badge: "30+ runtimes",
  },
  {
    icon: "💬",
    accentColor: "green" as const,
    title: "Messaging",
    description:
      "Send push notifications, emails, and SMS to your users with built-in providers and simple SDK calls from the server or client.",
    badge: "Multi-channel",
  },
  {
    icon: "🔴",
    accentColor: "red" as const,
    title: "Realtime",
    description:
      "Subscribe to any Appwrite event in real-time. Build live chats, collaborative tools, and always-in-sync user experiences.",
    badge: "< 100ms latency",
  },
];

export default function Features() {
  return (
    <Section id="features" className="bg-dark-400 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(253,54,110,0.06)_0%,transparent_60%)] pointer-events-none" />

      {/* Section header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-16 space-y-4">
        <p className="text-brand-pink text-sm font-semibold uppercase tracking-widest">
          Everything you need
        </p>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          All the building blocks,{" "}
          <span className="gradient-text">none of the hassle</span>
        </h2>
        <p className="text-white/50 text-lg leading-relaxed">
          Appwrite powers your entire backend so your team can focus on
          building great products, not infrastructure.
        </p>
      </div>

      {/* Feature grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <FadeIn key={feature.title} delay={i * 0.06}>
            <FeatureCard
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              badge={feature.badge}
              accentColor={feature.accentColor}
            />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
