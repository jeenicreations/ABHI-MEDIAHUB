import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Connect with ${SITE_CONFIG.companyName} for a custom digital marketing proposal, free growth audit, or instant WhatsApp consultation.`,
};

export default function ContactPage() {
  return (
    <div className="pt-20 bg-[#0E0F13]">
      <ContactSection />
    </div>
  );
}
