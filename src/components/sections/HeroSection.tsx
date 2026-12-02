import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";

const TICKER_ITEMS = [
  "Social Media Marketing",
  "Instagram & Facebook Ads",
  "Google Ads",
  "Website Development",
  "SEO Optimization",
  "AI Video Advertisements",
  "Graphic Designing",
  "Branding & Logo Design",
  "Content Creation",
  "Lead Generation",
  "WhatsApp Marketing",
  "Business Promotion",
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0E0F13] pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40"
    >
      {/* Ambient Orange & Charcoal Atmospheric Glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid-charcoal opacity-60" />
      <div className="pointer-events-none absolute -top-36 left-1/4 h-[460px] w-[460px] rounded-full bg-[#FF5A00]/22 blur-[140px] animate-pulse-glow" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-[400px] w-[400px] rounded-full bg-amber-500/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-orange-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A00]" />
              <span>{SITE_CONFIG.tagline}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
              Grow Your Business With{" "}
              <span className="orange-gradient-text">
                Powerful Digital Marketing
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {SITE_CONFIG.heroSubheadline}
            </p>

            {/* Trust Highlights */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-zinc-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#FF5A00]" />
                ROI-Focused Ad Scaling
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#FF5A00]" />
                Cinema-Grade AI Video Ads
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#FF5A00]" />
                Conversion Web &amp; SEO
              </span>
            </div>

            {/* Hero CTA Row */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl orange-gradient-bg px-7 py-4 text-sm font-bold text-white orange-glow-shadow transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Start Your Growth Plan</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/15"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                href="/#portfolio"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:text-orange-400"
              >
                <span>View Case Studies</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Agency Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {SITE_CONFIG.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl glass-dark p-4 transition-all duration-300 hover:border-orange-500/35"
                >
                  <div className="text-2xl font-extrabold text-white sm:text-[1.7rem]">
                    <span className="orange-gradient-text">{stat.value}</span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Showcase */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Glow ring behind artwork */}
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#FF5A00]/30 via-amber-500/10 to-transparent blur-2xl" />

              {/* Main Glass Visual Card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#15171F]/80 p-3 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[1.45rem]">
                  <Image
                    src="/images/hero-agency.jpg"
                    alt="ABHI MEDIA HUB 3D Glassmorphic Digital Marketing Growth Sculpture"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F13]/90 via-[#0E0F13]/20 to-transparent" />

                  {/* Bottom Embedded Glass Status Bar */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-[#0E0F13]/75 p-4 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400">
                          Full-Stack Growth Lab
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white">
                          Performance Ads · AI Video · Web
                        </p>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl orange-gradient-bg text-white shadow-lg shadow-orange-500/30">
                        <TrendingUp className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Glass Metric Badge Top-Left */}
              <div className="animate-float-slow absolute -left-3 top-8 hidden rounded-2xl border border-white/15 bg-[#12141C]/85 px-4 py-3 backdrop-blur-xl shadow-2xl sm:block lg:-left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/20 text-[#FF5A00]">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">+340% ROAS</p>
                    <p className="text-[11px] text-zinc-400">
                      AI Video + Meta Scale
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Glass Metric Badge Right-Center */}
              <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rounded-2xl border border-orange-500/30 bg-[#14161E]/88 px-4 py-3 backdrop-blur-xl shadow-2xl sm:block lg:-right-6">
                <p className="text-[10px] font-bold uppercase tracking-widest text-orange-400">
                  Client Retention
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-white">
                  97.4%
                </p>
                <div className="mt-1.5 h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[94%] rounded-full orange-gradient-bg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Capability Marquee Strip */}
      <div className="relative mt-16 border-y border-white/10 bg-white/[0.02] py-4 backdrop-blur-md">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-3 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
