"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  X,
} from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import { buildWhatsAppUrl } from "@/config/site";

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );

  const visibleProjects =
    selectedCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-white py-20 text-[#0E0F13] sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-65" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Creative Portfolio &amp; Case Studies</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E0F13] sm:text-4xl lg:text-[2.8rem]">
              Selected Campaigns That{" "}
              <span className="orange-gradient-text">Moved The Needle.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Explore how we pair bold visual direction with performance media,
              AI video commercials, and high-converting web platforms.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0E0F13] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1E212B]"
          >
            <span>Full Portfolio Gallery</span>
            <ArrowUpRight className="h-4 w-4 text-orange-400" />
          </Link>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-300 sm:text-sm ${
                  isActive
                    ? "orange-gradient-bg text-white orange-glow-shadow"
                    : "border border-zinc-200 bg-white text-zinc-700 hover:border-orange-400/50 hover:text-[#FF5A00]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-[0_18px_50px_rgba(14,15,19,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:border-orange-400/60 hover:shadow-[0_28px_70px_rgba(255,90,0,0.14)]"
            >
              {/* Card Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0F13]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.accentGradient} opacity-65`}
                />
                <div className="absolute top-4 left-4 rounded-full border border-white/25 bg-[#0E0F13]/75 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                  {project.category}
                </div>

                {/* Result Metric Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/20 bg-[#0E0F13]/82 px-4 py-2.5 text-white backdrop-blur-xl">
                  <div>
                    <span className="text-lg font-extrabold text-[#FF7A2F]">
                      {project.metricValue}
                    </span>
                    <span className="ml-2 text-xs font-medium text-zinc-200">
                      {project.metricLabel}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-zinc-400">
                    {project.secondaryMetric}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A00]">
                    {project.client} · {project.industry}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#0E0F13]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.deliverables.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-zinc-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-bold text-[#0E0F13] transition-all duration-300 group-hover:border-transparent group-hover:orange-gradient-bg group-hover:text-white"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#12141C] p-6 text-white shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-zinc-200 transition hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex rounded-full border border-orange-500/35 bg-orange-500/15 px-3 py-1 text-xs font-bold text-orange-300">
              {activeProject.category} · {activeProject.industry}
            </span>

            <h3
              id="case-study-title"
              className="mt-3 pr-10 text-2xl font-extrabold text-white sm:text-3xl"
            >
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-400">
              Client: {activeProject.client}
            </p>

            {/* Metric Highlight Strip */}
            <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl glass-dark-orange p-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                  Primary Result
                </p>
                <p className="mt-1 text-2xl font-extrabold text-white">
                  {activeProject.metricValue}{" "}
                  <span className="text-sm font-semibold text-zinc-300">
                    {activeProject.metricLabel}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                  Business Impact
                </p>
                <p className="mt-1 text-lg font-bold text-white">
                  {activeProject.secondaryMetric}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-300">
              <div>
                <h4 className="font-bold text-white">The Challenge</h4>
                <p className="mt-1 text-zinc-400">{activeProject.challenge}</p>
              </div>
              <div>
                <h4 className="font-bold text-white">
                  ABHI MEDIA HUB Execution
                </h4>
                <p className="mt-1 text-zinc-400">{activeProject.solution}</p>
              </div>
              <div>
                <h4 className="font-bold text-white">Deliverables Deployed</h4>
                <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeProject.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-zinc-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF5A00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <a
                href={buildWhatsAppUrl(
                  `Hi ABHI MEDIA HUB! I'd love results like "${activeProject.title}" for my brand.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl orange-gradient-bg px-5 py-3 text-xs font-bold text-white orange-glow-shadow transition hover:-translate-y-0.5"
              >
                <span>Build A Similar Campaign</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
