import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/process";

export function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-[#12141B] py-20 sm:py-28">
      {/* Decorative Lighting */}
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#FF5A00]/16 blur-[140px]" />
      <div className="pointer-events-none absolute top-12 right-0 h-80 w-80 rounded-full bg-amber-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FF5A00]" />
            <span>Why Choose ABHI MEDIA HUB</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Built For Brands That Demand{" "}
            <span className="orange-gradient-text">Unfair Market Advantage.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Most agencies sell deliverables. We engineer compounding revenue
            engines with senior-level strategy, transparent analytics, and
            world-class creative taste.
          </p>
        </div>

        {/* 6 Luxury Glass Bento Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.number}
              className="group relative overflow-hidden rounded-3xl glass-dark p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/45"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                  {item.highlight}
                </span>
                <span className="text-3xl font-black tracking-tighter text-white/10 transition-colors duration-300 group-hover:text-orange-500/35">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>

              <div className="mt-6 h-1 w-12 rounded-full bg-white/15 transition-all duration-500 group-hover:w-24 group-hover:orange-gradient-bg" />
            </div>
          ))}
        </div>

        {/* Bottom Highlight Banner */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl glass-dark-orange p-7 sm:flex-row sm:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              Zero Lock-In · Performance Driven
            </p>
            <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
              Want a custom 90-day growth roadmap tailored to your business?
            </h3>
          </div>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl orange-gradient-bg px-6 py-3.5 text-sm font-bold text-white orange-glow-shadow transition hover:-translate-y-0.5"
          >
            <span>Request Free Strategy Audit</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
