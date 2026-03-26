import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/pages/PageHeader";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing — Appwrite",
  description: "Transparent pricing that scales with your team.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For personal projects and exploration.",
    cta: "Get started",
    ctaVariant: "secondary" as const,
    popular: false,
    features: [
      "Up to 75K monthly active users",
      "10GB bandwidth",
      "2GB storage",
      "750K function executions",
      "1M requests",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: "$15",
    period: "per project / month",
    description: "For growing teams that need more scale.",
    cta: "Start free trial",
    ctaVariant: "primary" as const,
    popular: true,
    features: [
      "Unlimited monthly active users",
      "300GB bandwidth",
      "150GB storage",
      "3.5M function executions",
      "Unlimited requests",
      "Email support",
      "Custom domains",
      "Daily backups",
    ],
  },
  {
    name: "Scale",
    price: "Custom",
    period: "contact us",
    description: "For enterprises with advanced needs.",
    cta: "Talk to sales",
    ctaVariant: "outline" as const,
    popular: false,
    features: [
      "Everything in Pro",
      "SLA guarantees (99.99% uptime)",
      "Dedicated support",
      "SOC 2 reports",
      "Custom security review",
      "Priority infrastructure",
      "Org management",
      "SAML & SSO",
    ],
  },
];

const comparison = [
  { feature: "Projects", free: "1", pro: "Unlimited", scale: "Unlimited" },
  { feature: "Databases", free: "1", pro: "Unlimited", scale: "Unlimited" },
  { feature: "Bandwidth", free: "10GB", pro: "300GB", scale: "Custom" },
  { feature: "Support", free: "Community", pro: "Email", scale: "Dedicated" },
];

export default function PricingPage() {
  return (
    <div className="relative bg-[#0a0a0c] min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(253,54,110,0.06)_0%,transparent_60%)] pointer-events-none" />
      <Container className="relative z-10 py-24 lg:py-28">
        <PageHeader
          title="Pricing"
          description="No credit card required to start. Upgrade as you grow."
        />

        <div className="grid md:grid-cols-3 gap-5 items-start mb-20">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "relative rounded-2xl border overflow-hidden transition duration-300 flex flex-col",
                plan.popular
                  ? "border-brand-pink/60 shadow-glow bg-gradient-to-b from-brand-pink/[0.08] to-transparent"
                  : "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.14]"
              )}
            >
              {plan.popular ? (
                <p className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </p>
              ) : null}
              <div className="p-6 space-y-6 flex-1 flex flex-col">
                <div className="space-y-2 pt-2">
                  <h2 className="text-lg font-semibold text-white">{plan.name}</h2>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <p className="text-3xl font-bold text-white">
                    {plan.price}{" "}
                    <span className="text-base font-normal text-white/40">{plan.period}</span>
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-white/70 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-primary" aria-hidden>
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant={plan.ctaVariant} size="lg" className="w-full">
                  {plan.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>

        <section aria-labelledby="compare-heading" className="overflow-x-auto">
          <h2 id="compare-heading" className="sr-only">
            Plan comparison
          </h2>
          <table className="w-full min-w-[640px] text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th scope="col" className="py-4 pr-4 font-semibold text-white">
                  Feature
                </th>
                <th scope="col" className="py-4 px-4 font-semibold text-white/80">
                  Free
                </th>
                <th scope="col" className="py-4 px-4 font-semibold text-white/80">
                  Pro
                </th>
                <th scope="col" className="py-4 pl-4 font-semibold text-white/80">
                  Scale
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.feature} className="border-b border-white/[0.05]">
                  <th scope="row" className="py-3 pr-4 font-medium text-white/90">
                    {row.feature}
                  </th>
                  <td className="py-3 px-4 text-muted-foreground">{row.free}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.pro}</td>
                  <td className="py-3 pl-4 text-muted-foreground">{row.scale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </Container>
    </div>
  );
}
