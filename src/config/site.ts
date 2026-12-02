/**
 * Centralized Website & Contact Configuration for ABHI MEDIA HUB.
 *
 * Update phone numbers, WhatsApp number, email, office address,
 * and social links here — all CTAs, navbar, footer, floating WhatsApp concierge,
 * and contact forms read directly from this file.
 */

export const SITE_CONFIG = {
  companyName: "ABHI MEDIA HUB",
  shortName: "ABHI MEDIA HUB",
  tagline: "Creative Ideas. Powerful Marketing. Real Growth.",
  heroHeadline: "Grow Your Business With Powerful Digital Marketing",
  heroSubheadline:
    "We combine precision performance marketing, AI-powered creative production, and high-converting digital architecture to scale ambitious brands into category leaders.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://abhimediahub.com",
  foundedYear: 2021,

  contact: {
    /**
     * Configurable WhatsApp number in international format WITHOUT '+' or spaces.
     * Example: "919876543210" for +91 98765 43210, or "15551234567" for US.
     */
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917989736006",
    /** Human-readable phone number displayed across UI */
    displayPhone: "+91 79897 36006",
    /** Primary agency contact email */
    email: "hello@abhimediahub.com",
    /** Secondary new-business / growth desk email */
    growthEmail: "growth@abhimediahub.com",
    /** Studio headquarters / service region */
    address: "14th Floor, Nexus Creative Tower, CyberHub District, New Delhi NCR",
    globalPresence: "Serving D2C, SaaS & Enterprise Brands Worldwide",
    businessHours: "Mon – Sat · 9:30 AM – 7:30 PM IST",
    defaultWhatsAppMessage:
      "Hi ABHI MEDIA HUB team! I would like to discuss a digital marketing strategy to grow my business.",
  },

  socials: [
    {
      name: "Instagram",
      handle: "@surendra_chowdary_000",
      href: "https://www.instagram.com/surendra_chowdary_000?evlk=MTF5Z3JsNWNxa285YQ==",
    },
    {
      name: "Facebook",
      handle: "Abhi Media Hub",
      href: "https://facebook.com/abhimediahub",
    },
    {
      name: "LinkedIn",
      handle: "ABHI MEDIA HUB",
      href: "https://linkedin.com/company/abhimediahub",
    },
    {
      name: "YouTube",
      handle: "@abhimediahub",
      href: "https://youtube.com/@abhimediahub",
    },
    {
      name: "X",
      handle: "@abhimediahub",
      href: "https://x.com/abhimediahub",
    },
  ],

  navLinks: [
    { label: "Home", href: "/#home", sectionId: "home" },
    { label: "About", href: "/#about", sectionId: "about" },
    { label: "Services", href: "/#services", sectionId: "services" },
    { label: "Portfolio", href: "/#portfolio", sectionId: "portfolio" },
    { label: "Process", href: "/#process", sectionId: "process" },
    { label: "Testimonials", href: "/#testimonials", sectionId: "testimonials" },
    { label: "Contact", href: "/#contact", sectionId: "contact" },
  ],

  stats: [
    { value: "320+", label: "Campaigns Scaled", suffix: "" },
    { value: "5.4x", label: "Average Client ROAS", suffix: "" },
    { value: "$18M+", label: "Client Revenue Driven", suffix: "" },
    { value: "97%", label: "Partner Retention Rate", suffix: "" },
  ],
} as const;

/**
 * Generates a direct WhatsApp click-to-chat URL using the centralized configurable phone number.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanDigits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  const message = customMessage || SITE_CONFIG.contact.defaultWhatsAppMessage;
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
