import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import Features from "@/components/home/Features";
import Products from "@/components/home/Products";
import Stats from "@/components/home/Stats";
import Pricing from "@/components/home/Pricing";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Features />
      <Products />
      <Stats />
      <Pricing />
      <Testimonials />
      <CTA />
    </>
  );
}
