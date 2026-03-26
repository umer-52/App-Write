import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Appwrite",
  description: "Get in touch with the Appwrite team.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
