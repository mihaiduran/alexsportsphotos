import type { Metadata } from "next";
import { Statistics } from "@/components/home/statistics";
import { Hero } from "@/components/home/hero";
import { Services, Process, Gallery, About, Pricing, Experience, Faq, Contact } from "@/components/home/sections";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

export default function LandingPage() {
  return (
    <main id="inhalt" className="flex-1">
      <Hero />
      <Services />
      <Gallery />
      <Statistics />
      <Experience />
      <Pricing />
      <Process />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
