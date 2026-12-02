import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Globe2, Layers3, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

const ABOUT_PILLARS = [
  {
    icon: Globe2,
    title: "International Standards",
    text: "World-class design craft and performance systems tailored for global and high-growth regional brands.",
  },
  {
    icon: Layers3,
    title: "Creative Meets Data",
    text: "Every visual, reel, and headline is backed by real conversion telemetry—not guesswork.",
  },
  {
    icon: ShieldCheck,
    title: "Dedicated Accountability",
    text: "Direct senior strategists, crisp weekly reporting, and transparent ROI tracking.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 text-[#0E0F13] sm:py-28"
    >
      {/* Subtle Light Architectural Grid & Warm Glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Studio Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-100 p-2.5 shadow-[0_28px_70px_rgba(14,15,19,0.12)]">
              <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/about-studio.jpg"
                  alt="ABHI MEDIA HUB Creative Agency Studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F13]/70 via-transparent to-transparent" />
              </div>

              {/* Floating Dark Glass Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#0E0F13]/85 p-5 text-white backdrop-blur-xl shadow-2xl sm:max-w-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl orange-gradient-bg text-white shadow-lg shadow-orange-500/30">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
                      Since {SITE_CONFIG.foundedYear}
                    </p>
                    <p className="text-sm font-bold text-white">
                      $18M+ Tracked Client Growth
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
              <span>About {SITE_CONFIG.companyName}</span>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0E0F13] sm:text-4xl lg:text-[2.75rem]">
              Where Luxury Brand Craft Meets{" "}
              <span className="orange-gradient-text">
                Relentless Revenue Engineering.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg">
              {SITE_CONFIG.companyName} was founded on a simple conviction: great
              businesses shouldn&apos;t have to choose between unforgettable
              creative identity and measurable ROI.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Our cross-functional team of performance media buyers, AI video
              directors, brand architects, SEO strategists, and Next.js
              engineers operates as your embedded growth department—building
              cohesive systems that attract attention, earn trust, and convert
              clicks into loyal customers.
            </p>

            {/* 3 Glassmorphic Light Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ABOUT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl glass-light p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-[#FF5A00]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-[#0E0F13]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0E0F13] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1C1F28] hover:shadow-xl"
              >
                <span>Discover Our Story</span>
                <ArrowUpRight className="h-4 w-4 text-orange-400" />
              </Link>
              <Link
                href="/#services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF5A00] transition hover:text-orange-700"
              >
                <span>Explore All 12 Capabilities</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
