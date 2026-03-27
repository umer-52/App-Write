import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import ProductHero from "@/components/product/ProductHero";
import ProductSidebar from "@/components/product/ProductSidebar";
import ProductFeatureSection from "@/components/product/ProductFeatureSection";
import ProductUseCase from "@/components/product/ProductUseCase";
import ProductCodeBlock from "@/components/product/ProductCodeBlock";

export const metadata: Metadata = {
  title: "Authentication — Clikkle",
  description: "Authentication APIs with sessions, OAuth, OTP, and granular security controls.",
};

const sidebar = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "quickstart", label: "Quickstart" },
  { id: "use-cases", label: "Use cases" },
];

export default function ProductAuthPage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(253,54,110,0.08)_0%,transparent_60%)] pointer-events-none" />

      <Section className="pt-28 lg:pt-32" id="overview">
        <ProductHero
          eyebrow="Authentication"
          title="Secure auth that"
          highlight="just works."
          description="Ship sign-in and session management in minutes: email/password, OAuth, magic links, phone OTP, and custom JWT flows — with granular session control and server-side security."
          primaryCta={{ label: "Start building", href: "/contact" }}
          secondaryCta={{ label: "Read docs", href: "/docs" }}
          icon="🔐"
        />
      </Section>

      <Section className="py-16 lg:py-20">
        <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-start">
          <div className="space-y-16">
            <ProductFeatureSection
              id="features"
              title="Authentication primitives for every app"
              description="From consumer apps to enterprise SSO — build secure sign-in flows without reinventing infrastructure."
              features={[
                {
                  icon: "🔑",
                  title: "30+ OAuth providers",
                  description:
                    "Google, GitHub, Apple, Discord, and more — with a consistent API surface across providers.",
                },
                {
                  icon: "✨",
                  title: "Magic links & OTP",
                  description:
                    "Passwordless sign-in for better conversion, with email magic links and one-time passwords.",
                },
                {
                  icon: "🛡️",
                  title: "Granular sessions",
                  description:
                    "Manage sessions per device, rotate tokens, and revoke access instantly with server-side controls.",
                },
                {
                  icon: "🔒",
                  title: "Advanced security",
                  description:
                    "Support MFA patterns and enforce auth policies while keeping implementation ergonomic.",
                },
              ]}
            />

            <ProductCodeBlock
              id="quickstart"
              title="Authenticate users in a few lines"
              description="Pick your SDK and get to a working login flow quickly."
              tabs={[
                {
                  id: "js",
                  label: "JavaScript",
                  filename: "auth.js",
                  lines: [
                    {
                      tokens: [
                        { text: "import", type: "keyword" },
                        { text: " { Account, ID } ", type: "plain" },
                        { text: "from", type: "keyword" },
                        { text: ' "clikkle"', type: "string" },
                      ],
                    },
                    { tokens: [{ text: "", type: "plain" }] },
                    {
                      tokens: [
                        { text: "const ", type: "keyword" },
                        { text: "account", type: "var" },
                        { text: " = ", type: "plain" },
                        { text: "new ", type: "keyword" },
                        { text: "Account", type: "function" },
                        { text: "(client);", type: "plain" },
                      ],
                    },
                    { tokens: [{ text: "", type: "plain" }] },
                    { tokens: [{ text: "// Create a user", type: "comment" }] },
                    {
                      tokens: [
                        { text: "await ", type: "keyword" },
                        { text: "account.", type: "plain" },
                        { text: "create", type: "function" },
                        { text: "(", type: "plain" },
                      ],
                    },
                    {
                      indent: 1,
                      tokens: [
                        { text: "ID.", type: "plain" },
                        { text: "unique", type: "function" },
                        { text: "(),", type: "plain" },
                      ],
                    },
                    { indent: 1, tokens: [{ text: '"user@example.com"', type: "string" }, { text: ",", type: "plain" }] },
                    { indent: 1, tokens: [{ text: '"super-secret-password"', type: "string" }] },
                    { tokens: [{ text: ");", type: "plain" }] },
                    { tokens: [{ text: "", type: "plain" }] },
                    { tokens: [{ text: "// Create a session", type: "comment" }] },
                    {
                      tokens: [
                        { text: "const ", type: "keyword" },
                        { text: "session", type: "var" },
                        { text: " = ", type: "plain" },
                        { text: "await ", type: "keyword" },
                        { text: "account.", type: "plain" },
                        { text: "createEmailPasswordSession", type: "function" },
                        { text: "(", type: "plain" },
                      ],
                    },
                    {
                      indent: 1,
                      tokens: [
                        { text: '"user@example.com"', type: "string" },
                        { text: ", ", type: "plain" },
                        { text: '"super-secret-password"', type: "string" },
                      ],
                    },
                    { tokens: [{ text: ");", type: "plain" }] },
                  ],
                },
                {
                  id: "py",
                  label: "Python",
                  filename: "auth.py",
                  lines: [
                    { tokens: [{ text: "# pip install clikkle", type: "comment" }] },
                    { tokens: [{ text: "from", type: "keyword" }, { text: " clikkle.client ", type: "plain" }, { text: "import", type: "keyword" }, { text: " Client", type: "function" }] },
                    { tokens: [{ text: "from", type: "keyword" }, { text: " clikkle.services.account ", type: "plain" }, { text: "import", type: "keyword" }, { text: " Account", type: "function" }] },
                    { tokens: [{ text: "from", type: "keyword" }, { text: " clikkle.id ", type: "plain" }, { text: "import", type: "keyword" }, { text: " ID", type: "function" }] },
                    { tokens: [{ text: "", type: "plain" }] },
                    { tokens: [{ text: "client", type: "var" }, { text: " = ", type: "plain" }, { text: "Client", type: "function" }, { text: "()", type: "plain" }] },
                    {
                      indent: 1,
                      tokens: [
                        { text: ".set_endpoint", type: "function" },
                        { text: "(", type: "plain" },
                        { text: '"https://cloud.clikkle.io/v1"', type: "string" },
                        { text: ")", type: "plain" },
                      ],
                    },
                    {
                      indent: 1,
                      tokens: [
                        { text: ".set_project", type: "function" },
                        { text: "(", type: "plain" },
                        { text: '"my-app"', type: "string" },
                        { text: ")", type: "plain" },
                      ],
                    },
                    { tokens: [{ text: "", type: "plain" }] },
                    {
                      tokens: [
                        { text: "account", type: "var" },
                        { text: " = ", type: "plain" },
                        { text: "Account", type: "function" },
                        { text: "(", type: "plain" },
                        { text: "client", type: "var" },
                        { text: ")", type: "plain" },
                      ],
                    },
                    { tokens: [{ text: "", type: "plain" }] },
                    { tokens: [{ text: "# Create a user", type: "comment" }] },
                    {
                      tokens: [
                        { text: "account.", type: "plain" },
                        { text: "create", type: "function" },
                        { text: "(", type: "plain" },
                      ],
                    },
                    { indent: 1, tokens: [{ text: "ID.", type: "plain" }, { text: "unique", type: "function" }, { text: "(),", type: "plain" }] },
                    { indent: 1, tokens: [{ text: '"user@example.com"', type: "string" }, { text: ",", type: "plain" }] },
                    { indent: 1, tokens: [{ text: '"super-secret-password"', type: "string" }, { text: ")", type: "plain" }] },
                  ],
                },
              ]}
            />

            <ProductUseCase
              id="use-cases"
              title="Common patterns teams ship with Clikkle Auth"
              description="A few examples you can implement quickly using sessions, providers, and server-side rules."
              items={[
                {
                  title: "Multi-tenant SaaS",
                  description:
                    "Invite users to workspaces, enforce org membership, and manage per-device sessions safely.",
                },
                {
                  title: "Consumer onboarding",
                  description:
                    "Offer magic links, social sign-in, and OTP flows to reduce friction and improve conversion.",
                },
                {
                  title: "Admin dashboards",
                  description:
                    "Protect internal tooling with strict sessions, audit-friendly sign-in, and rapid revocation.",
                },
              ]}
            />
          </div>

          <ProductSidebar items={sidebar} ariaLabel="On this page" className="lg:pl-2" />
        </div>
      </Section>
    </div>
  );
}

