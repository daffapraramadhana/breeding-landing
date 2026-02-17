"use client";

import { LanguageProvider } from "@/components/language-provider";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Problems } from "@/components/problems";
import { Features } from "@/components/features";
import { AISection } from "@/components/ai-section";
import { Workflow } from "@/components/workflow";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Features />
        <AISection />
        <Workflow />
        <Stats />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
