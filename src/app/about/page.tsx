import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/pages/PageHeader";
import GlassCard from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "About — Appwrite",
  description: "The team behind the open-source backend platform.",
};

const team = [
  { name: "Eldad Fux", role: "Founder & CEO" },
  { name: "Christie Jacob", role: "Engineering" },
  { name: "Torsten Dittmann", role: "Engineering" },
  { name: "Steven Nguyen", role: "Product" },
  { name: "Laura Du Ry", role: "Developer Relations" },
  { name: "Damodar Lohani", role: "Engineering" },
];

export default function AboutPage() {
  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(253,54,110,0.06)_0%,transparent_60%)] pointer-events-none" />
      <Container className="relative z-10 py-24 lg:py-28">
        <PageHeader
          title="About"
          description="Appwrite is built by a global team of contributors and a core company focused on developer experience."
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
          {team.map((m) => (
            <li key={m.name}>
              <GlassCard size="sm" blurIntensity="low" colorTint="white">
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 border border-white/10 shrink-0"
                    aria-hidden
                  />
                  <div>
                    <h2 className="text-base font-semibold text-white">{m.name}</h2>
                    <p className="text-sm text-muted-foreground">{m.role}</p>
                  </div>
                </div>
              </GlassCard>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
