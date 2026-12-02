import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/syne";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE_CONFIG } from "@/config/site";

export const viewport: Viewport = {
  themeColor: "#0E0F13",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description:
    "ABHI MEDIA HUB is a premier international digital marketing agency specializing in Performance Ads, AI Video Commercials, SEO, Web Development, Branding, Lead Generation & WhatsApp Marketing.",
  keywords: [
    "ABHI MEDIA HUB",
    "Digital Marketing Agency",
    "Social Media Marketing",
    "Instagram and Facebook Ads",
    "Google Ads Agency",
    "AI Video Advertisements",
    "Website Development",
    "SEO Optimization",
    "Branding and Logo Design",
    "Lead Generation Agency",
    "WhatsApp Marketing",
  ],
  authors: [{ name: SITE_CONFIG.companyName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.companyName,
    title: `${SITE_CONFIG.companyName} — ${SITE_CONFIG.heroHeadline}`,
    description: SITE_CONFIG.heroSubheadline,
    images: [
      {
        url: "/images/hero-agency.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.companyName} — Luxury Digital Marketing Agency`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.heroSubheadline,
    images: ["/images/hero-agency.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.companyName,
    description: SITE_CONFIG.heroSubheadline,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.contact.displayPhone,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.contact.address,
    },
    sameAs: SITE_CONFIG.socials.map((s) => s.href),
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0E0F13] font-sans text-zinc-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
