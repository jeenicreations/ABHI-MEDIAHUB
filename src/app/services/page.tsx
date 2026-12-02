import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Digital Marketing Services",
  description: `Explore all 12 growth services by ${SITE_CONFIG.companyName}: Meta & Google Ads, SEO, Website Development, AI Video Ads, Branding, Lead Generation & WhatsApp Marketing.`,
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <ServicesSection />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
