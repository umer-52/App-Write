import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import ProductHero from "@/components/product/ProductHero";

export const metadata: Metadata = {
  title: "Storage — Clikkle",
  description: "File storage with buckets, previews, transforms, and access policies.",
};

export default function ProductStoragePage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(6,182,212,0.08)_0%,transparent_60%)] pointer-events-none" />
      <Section className="pt-28 lg:pt-32" id="overview">
        <ProductHero
          eyebrow="Storage"
          title="Ship file uploads with"
          highlight="zero hassle."
          description="Buckets, permissions, previews, and transformations — serve assets securely and fast without bespoke infrastructure."
          icon="📦"
        />
      </Section>
    </div>
  );
}

