"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { AGENCY_SERVICES, type AgencyService } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

const SERVICE_FILTERS = [
  "All",
  "Growth & Ads",
  "Creative & AI",
  "Web & Search",
  "Brand & Outreach",
] as const;

interface ServicesSectionProps {
  onSelectServiceForContact?: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectServiceForContact,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] =
    useState<(typeof SERVICE_FILTERS)[number]>("All");

  const filteredServices: AgencyService[] =
    activeFilter === "All"
      ? AGENCY_SERVICES
      : AGENCY_SERVICES.filter((s) => s.category === activeFilter);

  const handleInquireClick = (serviceTitle: string) => {
    if (onSelectServiceForContact) {
      onSelectServiceForContact(serviceTitle);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0E0F13] py-20 sm:py-28"
    >
      {/* Subtle Background Glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid-charcoal opacity-45" />
      <div className="pointer-events-none absolute top-24 left-1/2 h-96 w-[620px] -translate-x-1/2 rounded-full bg-[#FF5A00]/12 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A00]" />
              <span>12 Specialized Services</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.8rem]">
              Full-Spectrum Digital Growth{" "}
              <span className="orange-gradient-text">Engineered To Scale.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Every service inside ABHI MEDIA HUB works in harmony—combining
              high-converting design, AI video commercials, precision ads, and
              automated lead capture.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-orange-500/50 hover:bg-orange-500/15"
          >
            <span>Compare Full Service Suite</span>
            <ArrowUpRight className="h-4 w-4 text-orange-400" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {SERVICE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-300 sm:text-sm ${
                  isActive
                    ? "orange-gradient-bg text-white orange-glow-shadow"
                    : "border border-white/12 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {filter === "All" ? `All Services (${AGENCY_SERVICES.length})` : filter}
              </button>
            );
          })}
        </div>

        {/* 12 Service Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, index) => (
            <article
              key={service.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl glass-dark p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-orange-500/45 hover:shadow-[0_24px_60px_rgba(255,90,0,0.16)]"
            >
              {/* Hover Top Accent Glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[#FF5A00]/0 blur-3xl transition-all duration-500 group-hover:bg-[#FF5A00]/22" />

              <div>
                {/* Header Icon + Metric Pill */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-orange-500/25 bg-gradient-to-br from-orange-500/20 to-orange-500/5 text-[#FF7A2F] transition-transform duration-300 group-hover:scale-110 group-hover:text-white group-hover:orange-gradient-bg">
                    <ServiceIcon icon={service.icon} className="h-6 w-6" />
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-orange-300">
                      {service.metricBadge}
                    </span>
                    <span className="mt-1.5 text-[11px] font-medium text-zinc-500">
                      {String(index + 1).padStart(2, "0")} · {service.category}
                    </span>
                  </div>
                </div>

                {/* Title & Copy */}
                <h3 className="mt-5 text-xl font-bold text-white transition-colors group-hover:text-orange-300">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>

                {/* Key Deliverables */}
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-zinc-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-200 transition hover:text-orange-400"
                >
                  <span>Service Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => handleInquireClick(service.title)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-orange-500/35 bg-orange-500/12 px-3.5 py-2 text-xs font-bold text-orange-300 transition-all duration-300 hover:orange-gradient-bg hover:border-transparent hover:text-white"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
