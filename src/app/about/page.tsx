import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.companyName} — ${SITE_CONFIG.tagline}. Our creative directors, performance marketers, and web engineers build category-leading growth.`,
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-[#0E0F13] py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-charcoal opacity-50" />
        <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#FF5A00]/20 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
            {SITE_CONFIG.tagline}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Inside{" "}
            <span className="orange-gradient-text">
              {SITE_CONFIG.companyName}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-400 sm:text-lg">
            We are a modern digital growth partner uniting creative luxury with
            performance accountability for ambitious businesses worldwide.
          </p>
        </div>
      </section>

      <AboutSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
