export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  duration: string;
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: "01",
    title: "ROI-Obsessed Strategy",
    description:
      "We never chase vanity impressions. Every campaign, creative angle, and landing page is engineered around qualified leads, pipeline velocity, and net profit.",
    highlight: "Revenue First",
  },
  {
    number: "02",
    title: "AI + Human Creative Edge",
    description:
      "We fuse senior brand art directors with next-gen AI video & creative pipelines—delivering luxury studio quality at 5x traditional turnaround speed.",
    highlight: "10x Creative Velocity",
  },
  {
    number: "03",
    title: "Full-Stack Execution Under One Roof",
    description:
      "From brand identity and high-speed websites to Meta/Google Ads, SEO, and WhatsApp automation—zero disconnected freelancers or finger-pointing.",
    highlight: "12 Integrated Services",
  },
  {
    number: "04",
    title: "Radical Data Transparency",
    description:
      "Track live spend, cost-per-lead, ROAS, and conversion attribution with clear executive reporting and direct senior strategist access.",
    highlight: "Live Reporting",
  },
  {
    number: "05",
    title: "Conversion-Engineered Design",
    description:
      "Luxury aesthetics meet behavioral UX. We design interfaces, ads, and brand visuals that build instant trust and motivate immediate action.",
    highlight: "Luxury Craft",
  },
  {
    number: "06",
    title: "Agile Speed-to-Market",
    description:
      "Digital markets reward momentum. Our onboarding and creative testing sprints take campaigns from kickoff to live data in days, not quarters.",
    highlight: "Rapid Launch",
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Growth Audit",
    subtitle: "Deep Market Intelligence",
    description:
      "We dissect your business model, unit economics, competitors, ad account history, and website bottlenecks to uncover the fastest high-leverage growth opportunities.",
    deliverables: [
      "Full Ad Account & SEO Technical Audit",
      "Ideal Customer & Competitor Mapping",
      "90-Day Revenue Opportunity Forecast",
    ],
    duration: "Days 1 – 3",
  },
  {
    step: "02",
    title: "Strategy & Funnel Blueprint",
    subtitle: "Precision Architecture",
    description:
      "We engineer a custom omnichannel blueprint uniting brand positioning, high-converting landing experiences, tracking infrastructure, and WhatsApp/CRM automation.",
    deliverables: [
      "Channel Mix & Budget Allocation Plan",
      "Conversion Funnel & Offer Positioning",
      "Pixel, CAPI & GA4 Attribution Setup",
    ],
    duration: "Days 4 – 7",
  },
  {
    step: "03",
    title: "Creative & Web Production",
    subtitle: "Luxury Execution",
    description:
      "Our designers, AI video producers, copywriters, and developers craft scroll-stopping ad suites, sleek web assets, and persuasive brand storytelling.",
    deliverables: [
      "AI Video & Static Ad Creative Packs",
      "Custom Landing Pages / Website Build",
      "Automated WhatsApp & Email Sequences",
    ],
    duration: "Week 2",
  },
  {
    step: "04",
    title: "Launch, Optimize & Scale",
    subtitle: "Compounding Momentum",
    description:
      "We launch structured tests, kill underperformers fast, double down on winning hooks, and systematically scale budgets while protecting profit margins.",
    deliverables: [
      "Weekly Creative Refresh & Hook Testing",
      "Daily Bid & Audience Optimization",
      "Bi-Weekly Executive Growth Reviews",
    ],
    duration: "Ongoing Scaling",
  },
];
