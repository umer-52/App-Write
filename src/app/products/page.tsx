import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import PageHeader from "@/components/pages/PageHeader";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Products — Clikkle",
  description: "Authentication, databases, storage, functions, messaging, and more.",
};

const products = [
  {
    title: "Authentication",
    description:
      "Email, OAuth, magic links, phone OTP, and custom JWT flows with granular session control.",
    href: "/products/auth",
  },
  {
    title: "Databases",
    description:
      "Document database with queries, relationships, permissions, and real-time subscriptions.",
    href: "/products/database",
  },
  {
    title: "Storage",
    description: "File buckets, image transforms, CDN delivery, and access policies.",
    href: "/products/storage",
  },
  {
    title: "Functions",
    description: "Serverless functions in 30+ runtimes with HTTP, events, and cron triggers.",
    href: "/products/functions",
  },
  {
    title: "Messaging",
    description: "Email, SMS, and push templates with provider integrations.",
    href: "/features#messaging",
  },
  {
    title: "Realtime",
    description: "Subscribe to events and keep clients in sync with low-latency updates.",
    href: "/products/realtime",
  },
];

export default function ProductsPage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(253,54,110,0.08)_0%,transparent_60%)] pointer-events-none" />
      <Container className="relative z-10 py-24 lg:py-28">
        <PageHeader
          title="Products"
          description="Everything you need to ship backend features without running infrastructure."
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
          {products.map((p) => (
            <li key={p.title}>
              <GlassCard size="md" blurIntensity="medium" colorTint="white" className="h-full">
                <h2 className="text-xl font-semibold text-white mb-2">{p.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.description}</p>
                <Link
                  href={p.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-brand-pink-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </GlassCard>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
