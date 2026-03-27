import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Clikkle",
  description: "Get in touch with the Clikkle team.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
