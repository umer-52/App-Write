import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/pages/PageHeader";
import FadeIn from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Features — Appwrite",
  description: "Deep dive into authentication, databases, storage, and more.",
};

const sections = [
  {
    id: "auth",
    title: "Authentication",
    body:
      "Support for 30+ sign-in methods including OAuth, magic links, and phone OTP. Issue sessions, enforce MFA, and integrate with your identity provider when you need SSO.",
  },
  {
    id: "databases",
    title: "Databases",
    body:
      "Flexible document storage with indexing, relationships, and real-time subscriptions. Query from REST or GraphQL and keep clients synchronized with minimal boilerplate.",
  },
  {
    id: "storage",
    title: "Storage",
    body:
      "Buckets, file-level permissions, image transforms, and CDN-backed delivery so you can serve assets globally without a separate pipeline.",
  },
  {
    id: "functions",
    title: "Functions",
    body:
      "Deploy server-side logic in your preferred runtime. Trigger from HTTP, database events, schedules, or other platform hooks.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.08)_0%,transparent_60%)] pointer-events-none" />
      <Container className="relative z-10 py-24 lg:py-28">
        <PageHeader
          title="Features"
          description="A complete backend platform with APIs that stay consistent across SDKs and self-hosted installs."
        />
        <div className="space-y-16 max-w-3xl mx-auto">
          {sections.map((s, i) => (
            <FadeIn key={s.id} delay={i * 0.05}>
              <section
                id={s.id}
                aria-labelledby={`${s.id}-heading`}
                className="scroll-mt-28 border-b border-white/[0.06] pb-16 last:border-0 last:pb-0"
              >
                <h2
                  id={`${s.id}-heading`}
                  className="text-2xl sm:text-3xl font-bold text-white mb-4"
                >
                  {s.title}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{s.body}</p>
              </section>
            </FadeIn>
          ))}
        </div>
      </Container>
    </div>
  );
}
