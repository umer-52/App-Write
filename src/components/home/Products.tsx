"use client";

import { useState } from "react";
import Section from "@/components/layout/Section";
import CodeBlock from "@/components/ui/CodeBlock";

const tabs = [
  {
    id: "auth",
    label: "Authentication",
    icon: "🔐",
    description:
      "Add secure authentication to your app in minutes. Support 30+ OAuth providers, magic URLs, email OTP, and custom JWTs — with optional multi-factor authentication.",
    highlights: ["30+ OAuth providers", "Magic URL & OTP", "Multi-factor auth", "Custom JWT tokens"],
    code: [
      { tokens: [{ text: "import", type: "keyword" as const }, { text: " { Account, ID } ", type: "plain" as const }, { text: "from", type: "keyword" as const }, { text: ' "appwrite"', type: "string" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "account", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "new ", type: "keyword" as const }, { text: "Account", type: "function" as const }, { text: "(client);", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "// Create a new account", type: "comment" as const }] },
      { tokens: [{ text: "await ", type: "keyword" as const }, { text: "account.", type: "plain" as const }, { text: "create", type: "function" as const }, { text: "(", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "ID.", type: "plain" as const }, { text: "unique", type: "function" as const }, { text: "(),", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: '"user@example.com"', type: "string" as const }, { text: ",", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: '"super-secret-password"', type: "string" as const }] },
      { tokens: [{ text: ");", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "// Login with email & password", type: "comment" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "session", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "await ", type: "keyword" as const }, { text: "account.", type: "plain" as const }, { text: "createEmailPasswordSession", type: "function" as const }, { text: "(", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: '"user@example.com"', type: "string" as const }, { text: ", ", type: "plain" as const }, { text: '"super-secret-password"', type: "string" as const }] },
      { tokens: [{ text: ");", type: "plain" as const }] },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    icon: "🗄️",
    description:
      "A powerful document database with complex queries, relationships, custom permissions, and real-time subscriptions. Integrates seamlessly with your app.",
    highlights: ["Complex queries", "Real-time updates", "Document relationships", "Custom permissions"],
    code: [
      { tokens: [{ text: "import", type: "keyword" as const }, { text: " { Databases, Query } ", type: "plain" as const }, { text: "from", type: "keyword" as const }, { text: ' "appwrite"', type: "string" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "db", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "new ", type: "keyword" as const }, { text: "Databases", type: "function" as const }, { text: "(client);", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "// Query documents with filters", type: "comment" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "posts", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "await ", type: "keyword" as const }, { text: "db.", type: "plain" as const }, { text: "listDocuments", type: "function" as const }, { text: "(", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: '"blog-db"', type: "string" as const }, { text: ", ", type: "plain" as const }, { text: '"posts"', type: "string" as const }, { text: ", [", type: "plain" as const }] },
      { indent: 2, tokens: [{ text: "Query.", type: "plain" as const }, { text: "equal", type: "function" as const }, { text: "(", type: "plain" as const }, { text: '"status"', type: "string" as const }, { text: ", ", type: "plain" as const }, { text: '"published"', type: "string" as const }, { text: "),", type: "plain" as const }] },
      { indent: 2, tokens: [{ text: "Query.", type: "plain" as const }, { text: "orderDesc", type: "function" as const }, { text: "(", type: "plain" as const }, { text: '"created_at"', type: "string" as const }, { text: "),", type: "plain" as const }] },
      { indent: 2, tokens: [{ text: "Query.", type: "plain" as const }, { text: "limit", type: "function" as const }, { text: "(", type: "plain" as const }, { text: "10", type: "number" as const }, { text: ")", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "]", type: "plain" as const }] },
      { tokens: [{ text: ");", type: "plain" as const }] },
    ],
  },
  {
    id: "storage",
    label: "Storage",
    icon: "📦",
    description:
      "Upload, manage, and serve files with automatic image transformations, CDN delivery, and granular access control for every bucket.",
    highlights: ["Image transformations", "Global CDN", "Bucket policies", "Virus scanning"],
    code: [
      { tokens: [{ text: "import", type: "keyword" as const }, { text: " { Storage, ID } ", type: "plain" as const }, { text: "from", type: "keyword" as const }, { text: ' "appwrite"', type: "string" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "storage", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "new ", type: "keyword" as const }, { text: "Storage", type: "function" as const }, { text: "(client);", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "// Upload a file", type: "comment" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "file", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "await ", type: "keyword" as const }, { text: "storage.", type: "plain" as const }, { text: "createFile", type: "function" as const }, { text: "(", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: '"avatars-bucket"', type: "string" as const }, { text: ",", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "ID.", type: "plain" as const }, { text: "unique", type: "function" as const }, { text: "(),", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "document.", type: "plain" as const }, { text: "getElementById", type: "function" as const }, { text: "(", type: "plain" as const }, { text: '"file"', type: "string" as const }, { text: ").files[0]", type: "plain" as const }] },
      { tokens: [{ text: ");", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "// Get a resized preview URL", type: "comment" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "url", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "storage.", type: "plain" as const }, { text: "getFilePreview", type: "function" as const }, { text: "(", type: "plain" as const }, { text: '"avatars-bucket"', type: "string" as const }, { text: ", ", type: "plain" as const }, { text: "file.$id,", type: "plain" as const }, { text: " 200", type: "number" as const }, { text: ", ", type: "plain" as const }, { text: "200", type: "number" as const }, { text: ");", type: "plain" as const }] },
    ],
  },
  {
    id: "functions",
    label: "Functions",
    icon: "⚡",
    description:
      "Deploy serverless functions in 30+ runtimes. Respond to events, HTTP calls, or schedules — with logging, environment variables, and instant deployments.",
    highlights: ["30+ runtimes", "Event triggers", "Cron schedules", "Environment variables"],
    code: [
      { tokens: [{ text: "// functions/send-welcome/src/main.js", type: "comment" as const }] },
      { tokens: [{ text: "export default ", type: "keyword" as const }, { text: "async ", type: "keyword" as const }, { text: "(", type: "plain" as const }, { text: "{ req, res, log } ", type: "param" as const }, { text: ") => {", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "const ", type: "keyword" as const }, { text: "payload", type: "var" as const }, { text: " = JSON.", type: "plain" as const }, { text: "parse", type: "function" as const }, { text: "(req.body);", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "log", type: "function" as const }, { text: "(", type: "plain" as const }, { text: '"New user: "', type: "string" as const }, { text: " + payload.name);", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "// Send welcome email", type: "comment" as const }] },
      { indent: 1, tokens: [{ text: "await ", type: "keyword" as const }, { text: "sendWelcomeEmail", type: "function" as const }, { text: "(payload.email);", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "return ", type: "keyword" as const }, { text: "res.", type: "plain" as const }, { text: "json", type: "function" as const }, { text: "({", type: "plain" as const }] },
      { indent: 2, tokens: [{ text: "success", type: "param" as const }, { text: ": ", type: "plain" as const }, { text: "true", type: "keyword" as const }, { text: ",", type: "plain" as const }] },
      { indent: 2, tokens: [{ text: "message", type: "param" as const }, { text: ': ', type: "plain" as const }, { text: '"Welcome email sent!"', type: "string" as const }] },
      { indent: 1, tokens: [{ text: "});", type: "plain" as const }] },
      { tokens: [{ text: "};", type: "plain" as const }] },
    ],
  },
  {
    id: "messaging",
    label: "Messaging",
    icon: "💬",
    description:
      "Send push notifications, emails, and SMS across multiple providers. Target individual users, segments, or topics with a single unified API.",
    highlights: ["Push notifications", "Email providers", "SMS gateways", "Topic targeting"],
    code: [
      { tokens: [{ text: "import", type: "keyword" as const }, { text: " { Messaging, ID } ", type: "plain" as const }, { text: "from", type: "keyword" as const }, { text: ' "node-appwrite"', type: "string" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "const ", type: "keyword" as const }, { text: "messaging", type: "var" as const }, { text: " = ", type: "plain" as const }, { text: "new ", type: "keyword" as const }, { text: "Messaging", type: "function" as const }, { text: "(client);", type: "plain" as const }] },
      { tokens: [{ text: "", type: "plain" as const }] },
      { tokens: [{ text: "// Send push notification", type: "comment" as const }] },
      { tokens: [{ text: "await ", type: "keyword" as const }, { text: "messaging.", type: "plain" as const }, { text: "createPush", type: "function" as const }, { text: "(", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "ID.", type: "plain" as const }, { text: "unique", type: "function" as const }, { text: "(),", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: '"🎉 You have a new match!"', type: "string" as const }, { text: ",", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: '"Someone liked your profile"', type: "string" as const }, { text: ",", type: "plain" as const }] },
      { indent: 1, tokens: [{ text: "topics", type: "param" as const }, { text: ": [", type: "plain" as const }, { text: '"matches"', type: "string" as const }, { text: "]", type: "plain" as const }] },
      { tokens: [{ text: ");", type: "plain" as const }] },
    ],
  },
];

export default function Products() {
  const [active, setActive] = useState("auth");
  const tab = tabs.find((t) => t.id === active)!;

  return (
    <Section id="products" className="bg-[#0a0a0c]">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <p className="text-brand-pink text-sm font-semibold uppercase tracking-widest">
          Product suite
        </p>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          One platform,{" "}
          <span className="gradient-text-purple">infinite possibilities</span>
        </h2>
        <p className="text-white/50 text-lg leading-relaxed">
          Every API you need to ship your product, built and maintained by the
          Appwrite team.
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              active === t.id
                ? "bg-brand-pink text-white shadow-glow-sm"
                : "bg-white/5 text-white/60 hover:bg-white/8 hover:text-white border border-white/8"
            }`}
          >
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left: Info */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {tab.label}
            </h3>
            <p className="text-white/55 leading-relaxed text-lg">
              {tab.description}
            </p>
          </div>

          {/* Highlights */}
          <ul className="space-y-3">
            {tab.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-white/70">
                <div className="w-5 h-5 rounded-full bg-brand-pink/15 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-brand-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span className="text-sm font-medium">{h}</span>
              </li>
            ))}
          </ul>

          <button className="flex items-center gap-2 text-sm font-semibold text-brand-pink hover:gap-3 transition-all duration-200">
            Explore {tab.label} docs
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>

        {/* Right: Code */}
        <CodeBlock lines={tab.code} filename={`${tab.id}.js`} />
      </div>
    </Section>
  );
}
