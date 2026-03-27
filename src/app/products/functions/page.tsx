import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import ProductHero from "@/components/product/ProductHero";

export const metadata: Metadata = {
  title: "Functions — Clikkle",
  description: "Serverless functions with HTTP, events, and cron triggers.",
};

export default function ProductFunctionsPage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(254,148,88,0.08)_0%,transparent_60%)] pointer-events-none" />
      <Section className="pt-28 lg:pt-32" id="overview">
        <ProductHero
          eyebrow="Functions"
          title="Serverless runs"
          highlight="at your command."
          description="Deploy code in 30+ runtimes. Trigger via HTTP, events, or cron — with logging, environment variables, and rapid iteration."
          icon="⚡"
        />
      </Section>
    </div>
  );
}

