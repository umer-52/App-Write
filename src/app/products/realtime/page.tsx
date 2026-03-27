import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import ProductHero from "@/components/product/ProductHero";

export const metadata: Metadata = {
  title: "Realtime — Clikkle",
  description: "Low-latency subscriptions to keep clients in sync.",
};

export default function ProductRealtimePage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(239,68,68,0.08)_0%,transparent_60%)] pointer-events-none" />
      <Section className="pt-28 lg:pt-32" id="overview">
        <ProductHero
          eyebrow="Realtime"
          title="Sync clients with"
          highlight="instant events."
          description="Subscribe to Clikkle events and keep UIs live without polling — perfect for chats, collaboration, and dashboards."
          icon="🔴"
        />
      </Section>
    </div>
  );
}

