export type ServiceIconKey =
  | "share2"
  | "target"
  | "searchCheck"
  | "code2"
  | "trendingUp"
  | "sparkles"
  | "palette"
  | "crown"
  | "clapperboard"
  | "magnet"
  | "messageCircle"
  | "megaphone";

export interface AgencyService {
  id: string;
  slug: string;
  title: string;
  category: "Growth & Ads" | "Creative & AI" | "Web & Search" | "Brand & Outreach";
  icon: ServiceIconKey;
  tagline: string;
  description: string;
  longDescription: string;
  metricBadge: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
  outcomes: string[];
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: "social-media-marketing",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    category: "Brand & Outreach",
    icon: "share2",
    tagline: "Turn passive feeds into loyal brand communities.",
    description:
      "Full-funnel organic social strategy, editorial calendars, community management, and viral short-form storytelling built for modern attention spans.",
    longDescription:
      "We engineer cohesive social ecosystems across Instagram, LinkedIn, Facebook, and YouTube Shorts. Every post, reel, and story is guided by cultural velocity, aesthetic discipline, and conversion psychology so your audience doesn't just scroll—they advocate and buy.",
    metricBadge: "+240% Avg. Reach",
    timeline: "Monthly Retainer · Launch in 7 Days",
    idealFor: "D2C Brands, Lifestyle Businesses, Founders & B2B Leaders",
    deliverables: [
      "Monthly content & campaign calendar",
      "High-retention Reels & carousel production",
      "Active community engagement & DM funnels",
      "Competitor benchmarking & growth analytics",
    ],
    outcomes: [
      "Consistent luxury visual presence across all platforms",
      "Organic follower velocity with high buyer intent",
      "Measurable profile-to-website click growth",
    ],
  },
  {
    id: "instagram-facebook-ads",
    slug: "instagram-facebook-ads",
    title: "Instagram & Facebook Ads",
    category: "Growth & Ads",
    icon: "target",
    tagline: "High-ROAS Meta campaigns built to scale profitably.",
    description:
      "Precision audience architecture, scroll-stopping ad creatives, Pixel/CAPI tracking, and aggressive daily bid optimization for predictable sales.",
    longDescription:
      "Our Meta performance team pairs ruthless media buying with rapid creative testing. From broad-match Advantage+ scaling to surgical retargeting sequences, we build profit-first Meta ad engines that lower CPA while multiplying revenue.",
    metricBadge: "5.8x Peak ROAS",
    timeline: "Live Within 5 Business Days",
    idealFor: "E-Commerce Stores, Local Service Chains & High-Ticket Offers",
    deliverables: [
      "Meta Pixel & Conversions API (CAPI) setup",
      "Full-funnel TOFU / MOFU / BOFU campaign structure",
      "Weekly creative A/B testing & hook variations",
      "Live ROAS, CPA & MER executive dashboards",
    ],
    outcomes: [
      "Lower customer acquisition cost through creative testing",
      "Scalable daily ad spend without ROAS collapse",
      "Full-funnel retargeting that recovers abandoned intent",
    ],
  },
  {
    id: "google-ads",
    slug: "google-ads",
    title: "Google Ads",
    category: "Growth & Ads",
    icon: "searchCheck",
    tagline: "Capture buyers at the exact moment of high intent.",
    description:
      "Search, Performance Max, YouTube, and Shopping campaigns engineered to intercept high-intent demand and maximize every ad dollar.",
    longDescription:
      "When prospects actively search for what you sell, winning the top position with persuasive ad copy and high-converting landing pages changes everything. We eliminate wasted clicks with negative keyword sculpting, SKAG/intent clusters, and conversion-value bidding.",
    metricBadge: "-38% Cost Per Lead",
    timeline: "Audit & Launch in 5 Days",
    idealFor: "SaaS, Real Estate, Clinics, B2B Services & E-Commerce",
    deliverables: [
      "High-intent keyword & competitor gap research",
      "Search, Shopping & Performance Max orchestration",
      "Negative keyword shields & Quality Score optimization",
      "Enhanced conversion & offline CRM tracking",
    ],
    outcomes: [
      "Immediate qualified traffic from active searchers",
      "Higher impression share on money keywords",
      "Clean attribution from click to closed revenue",
    ],
  },
  {
    id: "website-development",
    slug: "website-development",
    title: "Website Development",
    category: "Web & Search",
    icon: "code2",
    tagline: "Ultra-fast, luxury web experiences built to convert.",
    description:
      "Bespoke Next.js & React websites, high-converting landing pages, and e-commerce storefronts engineered for speed, UX, and maximum conversions.",
    longDescription:
      "Your website is your 24/7 flagship showroom. We craft blazing-fast, responsive digital platforms with precision UI/UX, interactive micro-animations, Core Web Vitals optimization, and frictionless lead capture that outperform generic templates.",
    metricBadge: "99 Lighthouse Score",
    timeline: "2 – 4 Weeks End-to-End",
    idealFor: "Growth Startups, Luxury Brands & Scaling Enterprises",
    deliverables: [
      "Custom UI/UX architecture & interactive prototyping",
      "Next.js / React responsive frontend engineering",
      "CRM, WhatsApp & payment gateway integrations",
      "Core Web Vitals speed & technical SEO foundation",
    ],
    outcomes: [
      "Sub-second page transitions that boost ad conversion rates",
      "World-class brand authority from the first impression",
      "Clean, scalable codebase ready for future growth",
    ],
  },
  {
    id: "seo-optimization",
    slug: "seo-optimization",
    title: "SEO Optimization",
    category: "Web & Search",
    icon: "trendingUp",
    tagline: "Own page one and compound free organic traffic.",
    description:
      "Technical SEO audits, authority link-building, local Google Maps domination, and AI-assisted editorial clusters that rank and convert.",
    longDescription:
      "Paid ads stop the second you pause spend—organic search compounds every single month. Our SEO specialists fix deep crawl bottlenecks, deploy structured schema markup, and build authoritative content hubs that capture commercial-intent rankings.",
    metricBadge: "+310% Organic Traffic",
    timeline: "90-Day Authority Sprint & Ongoing",
    idealFor: "Multi-Location Businesses, B2B SaaS & Content-Driven Brands",
    deliverables: [
      "Comprehensive technical & Core Web Vitals audit",
      "Commercial keyword mapping & topic clusters",
      "On-page schema markup & internal linking engine",
      "High-authority digital PR & Local Pack SEO",
    ],
    outcomes: [
      "Sustainable non-branded search visibility",
      "Lower blended customer acquisition cost over time",
      "Higher Google Business Profile calls and map visits",
    ],
  },
  {
    id: "ai-video-advertisements",
    slug: "ai-video-advertisements",
    title: "AI Video Advertisements",
    category: "Creative & AI",
    icon: "sparkles",
    tagline: "Cinema-grade AI commercial ads at 10x creative speed.",
    description:
      "Next-generation AI commercial films, hyper-realistic product showcases, synthetic presenters, and multi-hook ad variations without studio bottlenecks.",
    longDescription:
      "Modern paid social demands fresh winning creatives every week. Using cutting-edge generative video pipelines, motion compositing, sound design, and human creative direction, we produce luxury commercial spots and high-converting UGC-style AI ads in days instead of months.",
    metricBadge: "3.4x Higher Thumb-Stop",
    timeline: "72-Hour Turnaround Per Batch",
    idealFor: "Performance Marketers, E-Commerce & Product Launches",
    deliverables: [
      "Scriptwriting & 3-second visual hook engineering",
      "AI cinema product scenes & dynamic motion graphics",
      "Studio voiceover, SFX & kinetic subtitle mastering",
      "Vertical (9:16), Square (1:1) & 16:9 ad variations",
    ],
    outcomes: [
      "Dramatically lower video production cost per campaign",
      "Rapid multi-hook testing to beat ad fatigue",
      "Broadcast-caliber visual polish for social feeds",
    ],
  },
  {
    id: "graphic-designing",
    slug: "graphic-designing",
    title: "Graphic Designing",
    category: "Creative & AI",
    icon: "palette",
    tagline: "Scroll-stopping visual assets crafted with editorial rigor.",
    description:
      "Ad creatives, social carousels, pitch decks, packaging, and campaign key visuals designed to command instant visual authority.",
    longDescription:
      "Great design makes people trust your pricing before reading a single word. Our design studio crafts pixel-perfect static and carousel ad sets, investor decks, print collaterals, and campaign systems aligned with your brand's visual language.",
    metricBadge: "+68% Ad CTR Lift",
    timeline: "48-Hour Creative Turnaround",
    idealFor: "Brands Needing Dedicated Senior Design Velocity",
    deliverables: [
      "High-converting Meta & Display static ad suites",
      "Editorial social carousels & campaign toolkits",
      "Executive pitch decks, brochures & event visuals",
      "Print-ready packaging & retail merchandising assets",
    ],
    outcomes: [
      "Consistent premium look across every touchpoint",
      "Higher click-through rates on paid social placements",
      "Zero design bottlenecks during product launches",
    ],
  },
  {
    id: "branding-logo-design",
    slug: "branding-logo-design",
    title: "Branding & Logo Design",
    category: "Creative & AI",
    icon: "crown",
    tagline: "Unforgettable visual identities built for category leaders.",
    description:
      "Strategic brand positioning, bespoke geometric logos, typography systems, color architecture, and comprehensive brand guidelines.",
    longDescription:
      "A logo is only the tip of the iceberg. We build timeless brand universes—from market positioning and verbal tone to bespoke logomarks, icon systems, and strict brand bibles—ensuring your company commands higher margins and instant recognition.",
    metricBadge: "100% Bespoke Craft",
    timeline: "2 – 3 Weeks Brand Sprint",
    idealFor: "New Ventures, Rebrands & Luxury Market Entrants",
    deliverables: [
      "Brand positioning, archetype & messaging framework",
      "Primary logomark, wordmark & monogram suite",
      "Curated typography, color palette & glass/texture tokens",
      "Complete PDF Brand Book & vector source files",
    ],
    outcomes: [
      "Immediate visual differentiation from local competitors",
      "Cohesive identity ready for web, packaging & ads",
      "Elevated perceived value and pricing power",
    ],
  },
  {
    id: "content-creation",
    slug: "content-creation",
    title: "Content Creation",
    category: "Creative & AI",
    icon: "clapperboard",
    tagline: "Story-driven reels, copy, and visual storytelling that sell.",
    description:
      "Short-form video editing, persuasive conversion copywriting, product storytelling, and founder thought-leadership production.",
    longDescription:
      "Content is the fuel of every modern acquisition engine. From punchy 30-second Reels and YouTube scripts to persuasive email flows and website copywriting, we create multi-format assets engineered to educate, entertain, and convert.",
    metricBadge: "10M+ Organic Views",
    timeline: "Weekly Production Sprints",
    idealFor: "Personal Brands, Agencies, Coaches & Consumer Brands",
    deliverables: [
      "Short-form video editing with motion typography",
      "Hook-driven scripts & storyboards",
      "Long-form blogs, email sequences & landing copy",
      "Monthly content performance reviews",
    ],
    outcomes: [
      "Stronger brand affinity and audience watch-time",
      "Cohesive narrative across organic and paid channels",
      "Effortless founder & brand authority building",
    ],
  },
  {
    id: "lead-generation",
    slug: "lead-generation",
    title: "Lead Generation",
    category: "Growth & Ads",
    icon: "magnet",
    tagline: "Predictable pipelines of sales-qualified prospects.",
    description:
      "End-to-end acquisition funnels, interactive lead magnets, landing pages, CRM automation, and qualification scoring that fill your sales calendar.",
    longDescription:
      "Vanity clicks don't pay the bills—qualified booked calls do. We architect complete lead-gen systems combining high-intent traffic, frictionless multi-step qualification forms, instant WhatsApp/email nurture triggers, and CRM pipeline routing.",
    metricBadge: "4,200+ Leads / Qtr",
    timeline: "System Live in 10 Days",
    idealFor: "Real Estate, Healthcare, EdTech, Finance & B2B Consulting",
    deliverables: [
      "Dedicated high-converting funnel landing pages",
      "Lead qualification forms & automated CRM sync",
      "Instant SMS / WhatsApp / Email speed-to-lead flows",
      "Cost-per-qualified-appointment optimization",
    ],
    outcomes: [
      "Higher lead-to-appointment show rates",
      "Sales teams speak only with pre-qualified buyers",
      "Predictable weekly pipeline volume",
    ],
  },
  {
    id: "whatsapp-marketing",
    slug: "whatsapp-marketing",
    title: "WhatsApp Marketing",
    category: "Brand & Outreach",
    icon: "messageCircle",
    tagline: "98% open rates with automated conversational commerce.",
    description:
      "WhatsApp Business API broadcasts, interactive chatbots, abandoned cart recovery, and Click-to-WhatsApp ad funnels that close deals fast.",
    longDescription:
      "Meet your customers in the app they check 50 times a day. We set up compliant WhatsApp Business API workflows, segmented broadcast campaigns, automated qualification bots, and Click-to-WhatsApp Meta ads that turn chats directly into paid orders.",
    metricBadge: "98% Open Rate",
    timeline: "Setup & Flows in 5 Days",
    idealFor: "D2C E-Commerce, Local Retail, Clinics & Service Brands",
    deliverables: [
      "WhatsApp Business API verification & catalog setup",
      "Automated greeting, FAQ & lead-capture chatbots",
      "Segmented promotional broadcast campaigns",
      "Click-to-WhatsApp ad funnel integration",
    ],
    outcomes: [
      "3x faster response-to-sale conversion cycle",
      "High repeat purchase rates from existing customers",
      "Zero missed inquiries after business hours",
    ],
  },
  {
    id: "business-promotion",
    slug: "business-promotion",
    title: "Business Promotion",
    category: "Brand & Outreach",
    icon: "megaphone",
    tagline: "360-degree launch & market dominance campaigns.",
    description:
      "Integrated omnichannel growth sprints combining hyper-local reach, creator collaborations, PR spotlights, and multi-platform blitzes.",
    longDescription:
      "Launching a new location, flagship product, or nationwide brand push? Our 360-degree Business Promotion packages synchronize paid ads, influencer seeding, Google Maps visibility, WhatsApp blasts, and high-impact creative assets into one unstoppable market wave.",
    metricBadge: "360° Market Reach",
    timeline: "Custom 30 / 60 / 90-Day Blitz",
    idealFor: "Grand Openings, Product Drops & Regional Expansion",
    deliverables: [
      "Omnichannel campaign roadmap & media mix",
      "Creator / micro-influencer coordination briefs",
      "Geo-targeted awareness & foot-traffic ads",
      "Post-campaign market impact & ROI report",
    ],
    outcomes: [
      "Immediate brand buzz and local market awareness",
      "Synchronized messaging across online and offline touchpoints",
      "Accelerated launch revenue momentum",
    ],
  },
];

export function getServiceBySlug(slug: string): AgencyService | undefined {
  return AGENCY_SERVICES.find((service) => service.slug === slug);
}
