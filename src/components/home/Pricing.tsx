 "use client";

import { useMemo, useState } from "react";
import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    currencySymbol: "$",
    periodMonthly: "per project / month",
    periodYearly: "per project / year",
    billed: "forever",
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
    limits: ["1 project", "1 database", "3 OAuth providers"],
  },
  {
    name: "Pro",
    monthlyPrice: 15,
    yearlyPrice: 144,
    currencySymbol: "$",
    periodMonthly: "per project / month",
    periodYearly: "per project / year",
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
    limits: [],
  },
  {
    name: "Scale",
    monthlyPrice: null as number | null,
    yearlyPrice: null as number | null,
    currencySymbol: "$",
    periodMonthly: "contact us",
    periodYearly: "contact us",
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
    limits: [],
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const displayPlans = useMemo(() => {
    return plans.map((p) => {
      if (p.monthlyPrice == null || p.yearlyPrice == null) {
        return {
          ...p,
          priceLabel: "Custom",
          periodLabel: billing === "monthly" ? p.periodMonthly : p.periodYearly,
        };
      }

      const amount = billing === "monthly" ? p.monthlyPrice : p.yearlyPrice;
      const isFree = amount === 0;
      const priceLabel = isFree ? `${p.currencySymbol}0` : `${p.currencySymbol}${amount}`;
      const periodLabel = isFree ? p.billed : billing === "monthly" ? p.periodMonthly : p.periodYearly;

      return { ...p, priceLabel, periodLabel };
    });
  }, [billing]);

  return (
    <Section id="pricing" className="bg-[#0a0a0c]">
      <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
        <p className="text-brand-pink text-sm font-semibold uppercase tracking-widest">
          Pricing
        </p>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Start free,{" "}
          <span className="gradient-text">scale with confidence</span>
        </h2>
        <p className="text-white/50 text-lg">
          No credit card required to start. Upgrade as you grow.
        </p>
      </div>

      {/* Billing toggle */}
      <div className="flex justify-center mb-10">
        <div
          className="inline-flex items-center gap-1 rounded-2xl border border-white/[0.10] bg-white/[0.03] backdrop-blur-sm p-1"
          role="group"
          aria-label="Billing period"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              billing === "monthly"
                ? "bg-white/[0.08] text-white"
                : "text-white/60 hover:text-white hover:bg-white/[0.04]"
            }`}
            aria-pressed={billing === "monthly"}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              billing === "yearly"
                ? "bg-white/[0.08] text-white"
                : "text-white/60 hover:text-white hover:bg-white/[0.04]"
            }`}
            aria-pressed={billing === "yearly"}
          >
            Yearly
            <span className="ml-2 text-[11px] font-bold text-brand-pink bg-brand-pink/15 px-2 py-0.5 rounded-full">
              Save
            </span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5 items-start">
        {displayPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl border overflow-hidden transition duration-300 ${
              plan.popular
                ? "border-brand-pink/60 shadow-glow bg-gradient-to-b from-brand-pink/[0.08] to-transparent"
                : "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.14]"
            }`}
          >
            {/* Popular badge */}
            {plan.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-pink text-white text-xs font-bold px-4 py-1 rounded-full">
                Most Popular
              </div>
            )}

            <div className="p-8 space-y-6">
              {/* Plan name + price */}
              <div className="space-y-2 pt-2">
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <div className="flex items-end gap-1.5">
                  <span className="text-4xl font-extrabold text-white tabular-nums transition-opacity duration-200">
                    {plan.priceLabel}
                  </span>
                  {plan.priceLabel !== "Custom" ? (
                    <span className="text-sm text-white/40 mb-1.5 leading-tight">
                      {plan.periodLabel}
                    </span>
                  ) : (
                    <span className="text-sm text-white/40 mb-1.5 leading-tight">
                      {plan.periodLabel}
                    </span>
                  )}
                </div>
                <p className="text-sm text-white/50">{plan.description}</p>
              </div>

              {/* CTA */}
              <Button
                variant={plan.ctaVariant}
                size="lg"
                className="w-full justify-center"
              >
                {plan.cta}
              </Button>

              {/* Divider */}
              <div className="border-t border-white/[0.07]" />

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <svg
                      className="w-4 h-4 text-brand-pink shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {f}
                  </li>
                ))}
                {plan.limits.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/35">
                    <svg
                      className="w-4 h-4 text-white/25 shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <p className="text-center text-sm text-white/30 mt-8">
        All plans include SSL, unlimited team members, and full API access.{" "}
        <button className="text-brand-pink hover:underline underline-offset-2">
          Compare all features →
        </button>
      </p>
    </Section>
  );
}
