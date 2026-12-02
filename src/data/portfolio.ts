export type PortfolioCategory =
  | "All"
  | "Performance Ads"
  | "Branding & Design"
  | "Web & SEO"
  | "AI Video";

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  industry: string;
  category: Exclude<PortfolioCategory, "All">;
  image: string;
  metricValue: string;
  metricLabel: string;
  secondaryMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  accentGradient: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Performance Ads",
  "Branding & Design",
  "Web & SEO",
  "AI Video",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "velora-skincare-scale",
    title: "D2C Skincare 6.4x ROAS Scaling Engine",
    client: "Velora Botanicals",
    industry: "Luxury Beauty & D2C",
    category: "Performance Ads",
    image: "/images/portfolio-aivideo.jpg",
    metricValue: "6.4x",
    metricLabel: "Blended ROAS",
    secondaryMetric: "+340% Monthly Revenue",
    summary:
      "Restructured Meta & Google Shopping funnels with rapid UGC + AI video creative sprints to triple monthly ad spend profitably.",
    challenge:
      "Rising acquisition costs and creative fatigue stalled monthly revenue below $45K with inconsistent return on ad spend.",
    solution:
      "Deployed Conversion API server tracking, segmented Advantage+ prospecting, and tested 18 new video hooks per month paired with WhatsApp cart recovery.",
    deliverables: [
      "Instagram & Facebook Ads",
      "Google Shopping",
      "AI Video Ads",
      "WhatsApp Recovery",
    ],
    accentGradient: "from-orange-500/30 via-amber-500/10 to-zinc-900",
  },
  {
    id: "krono-watch-identity",
    title: "Krono Atelier Global Brand & Packaging System",
    client: "Krono Horology",
    industry: "Luxury Accessories",
    category: "Branding & Design",
    image: "/images/portfolio-branding.jpg",
    metricValue: "+82%",
    metricLabel: "Average Order Value",
    secondaryMetric: "14 Countries Shipped",
    summary:
      "Complete visual rebrand, metallic copper-orange packaging architecture, and editorial campaign art direction for a flagship watch drop.",
    challenge:
      "Generic visual identity failed to justify premium pricing or stand out against established heritage watchmakers.",
    solution:
      "Crafted a sharp geometric monogram, luxury dark-charcoal & warm-amber brand system, unboxing experience, and cohesive social lookbook.",
    deliverables: [
      "Branding & Logo Design",
      "Graphic Designing",
      "Packaging System",
      "Social Launch Kit",
    ],
    accentGradient: "from-orange-600/30 via-stone-800/30 to-zinc-950",
  },
  {
    id: "apex-medspa-web-seo",
    title: "High-Speed Next.js Platform & Local SEO Domination",
    client: "Apex Aesthetics & Wellness",
    industry: "Healthcare & Clinics",
    category: "Web & SEO",
    image: "/images/about-studio.jpg",
    metricValue: "+310%",
    metricLabel: "Organic Traffic",
    secondaryMetric: "480+ Booked Consults/Mo",
    summary:
      "Rebuilt a slow legacy site into a 99-Lighthouse Next.js booking experience with local SEO & instant WhatsApp consultation scheduling.",
    challenge:
      "4.8-second mobile load times caused 64% bounce rates on paid search traffic and weak Google Maps rankings across 4 clinic locations.",
    solution:
      "Engineered a sub-second Next.js architecture with localized schema markup, high-converting treatment pages, and automated WhatsApp booking flows.",
    deliverables: [
      "Website Development",
      "SEO Optimization",
      "Google Ads",
      "Lead Generation",
    ],
    accentGradient: "from-amber-500/25 via-zinc-800/40 to-zinc-950",
  },
  {
    id: "solaris-ev-ai-commercial",
    title: "AI-Powered Commercial Launch & Viral Reels Blitz",
    client: "Solaris Mobility",
    industry: "Electric Urban Vehicles",
    category: "AI Video",
    image: "/images/hero-agency.jpg",
    metricValue: "4.2M",
    metricLabel: "Campaign Views",
    secondaryMetric: "2,900+ Test Ride Leads",
    summary:
      "Produced cinema-grade AI product launch commercials and 24 high-retention short-form variations in 10 days—at 20% of traditional shoot cost.",
    challenge:
      "Tight product launch window left zero time for international location shoots while needing premium broadcast-caliber visuals.",
    solution:
      "Combined generative 3D motion sequences, custom sound mastering, and hyper-targeted Instagram & YouTube pre-roll campaigns.",
    deliverables: [
      "AI Video Advertisements",
      "Content Creation",
      "Social Media Marketing",
      "Business Promotion",
    ],
    accentGradient: "from-orange-500/35 via-orange-950/30 to-zinc-950",
  },
  {
    id: "urban-estate-leads",
    title: "Luxury Real Estate Multi-Channel Lead Engine",
    client: "Aurelia Residences",
    industry: "Luxury Real Estate",
    category: "Performance Ads",
    image: "/images/about-studio.jpg",
    metricValue: "1,450+",
    metricLabel: "Qualified Buyer Leads",
    secondaryMetric: "42% Lower CPL",
    summary:
      "Synchronized Google Search, Meta Lead Forms, and automated WhatsApp concierge qualification for a $40M residential tower launch.",
    challenge:
      "Brokers were overwhelmed by low-intent inquiries and slow manual follow-ups that lost HNWI buyers to competing developments.",
    solution:
      "Built multi-step intent filters, instant WhatsApp brochure delivery bots, and CRM call routing within 30 seconds of inquiry.",
    deliverables: [
      "Lead Generation",
      "Google Ads",
      "WhatsApp Marketing",
      "Instagram & Facebook Ads",
    ],
    accentGradient: "from-orange-500/30 via-zinc-900/60 to-black",
  },
  {
    id: "nova-fintech-brand",
    title: "FinTech SaaS Brand System & Conversion Web App",
    client: "PayPulse Global",
    industry: "B2B SaaS & FinTech",
    category: "Web & SEO",
    image: "/images/portfolio-branding.jpg",
    metricValue: "+185%",
    metricLabel: "Demo Request Rate",
    secondaryMetric: "Series A Ready Brand",
    summary:
      "Crafted a crisp glassmorphic web experience, product UI illustrations, and technical SEO content hub ahead of Series A fundraising.",
    challenge:
      "Outdated developer-built site failed to communicate enterprise trust or convert inbound organic and LinkedIn traffic into demos.",
    solution:
      "Delivered a complete rebrand, interactive ROI calculator, crisp technical SEO structure, and high-trust enterprise case study architecture.",
    deliverables: [
      "Website Development",
      "Branding & Logo Design",
      "SEO Optimization",
      "Graphic Designing",
    ],
    accentGradient: "from-amber-600/25 via-zinc-900/50 to-zinc-950",
  },
];
