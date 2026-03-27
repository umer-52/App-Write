import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clikkle — Your backend, minus the hassle",
  description:
    "Build like a team of hundreds. Clikkle is an open-source backend platform that provides developers with all the core APIs required to build any application.",
  keywords: [
    "backend as a service",
    "baas",
    "open source",
    "clikkle",
    "database",
    "authentication",
    "storage",
    "serverless",
  ],
  openGraph: {
    title: "Clikkle — Your backend, minus the hassle",
    description:
      "Build like a team of hundreds. Clikkle is an open-source backend platform.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-white font-sans antialiased overflow-x-hidden bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(30,58,138,0.20)_0%,transparent_60%),linear-gradient(180deg,#09090b_0%,#0d0d0f_100%)]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
