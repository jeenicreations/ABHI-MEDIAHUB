import type { Metadata } from "next";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description: `Verified ROAS, branding, SEO, web development, and AI video case studies crafted by ${SITE_CONFIG.companyName}.`,
};

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-[#0E0F13] py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid-charcoal opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
            Proven Client Results
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            Creative Portfolio &amp;{" "}
            <span className="orange-gradient-text">Growth Case Studies</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-400">
            Real campaigns, measurable ROAS, and category-defining digital
            identities built by {SITE_CONFIG.companyName}.
          </p>
        </div>
      </section>
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
