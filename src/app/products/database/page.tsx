import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import ProductHero from "@/components/product/ProductHero";

export const metadata: Metadata = {
  title: "Databases — Clikkle",
  description: "Document databases with queries, permissions, and realtime subscriptions.",
};

export default function ProductDatabasePage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.08)_0%,transparent_60%)] pointer-events-none" />
      <Section className="pt-28 lg:pt-32" id="overview">
        <ProductHero
          eyebrow="Databases"
          title="Powerful documents with"
          highlight="real-time queries."
          description="Model data with flexible collections, advanced queries, relationships, permissions, and subscriptions — with a consistent SDK experience."
          icon="🗄️"
        />
      </Section>
    </div>
  );
}

