import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation — Clikkle",
  description: "Guides, API reference, and platform documentation.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
