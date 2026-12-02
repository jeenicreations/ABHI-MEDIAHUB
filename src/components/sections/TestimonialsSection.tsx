"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { CLIENT_TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(CLIENT_TESTIMONIALS.length / pageSize);

  const visibleTestimonials = CLIENT_TESTIMONIALS.slice(
    page * pageSize,
    page * pageSize + pageSize
  );

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-20 text-[#0E0F13] sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-65" />
      <div className="pointer-events-none absolute top-0 right-1/4 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>Client Testimonials</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E0F13] sm:text-4xl lg:text-[2.75rem]">
              Trusted By Founders &amp;{" "}
              <span className="orange-gradient-text">Growth Teams.</span>
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Verified partner feedback from high-growth D2C, real estate,
              healthcare, and SaaS leaders.
            </p>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setPage((prev) => (prev - 1 + totalPages) % totalPages)
              }
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-[#0E0F13] shadow-sm transition hover:border-orange-500 hover:text-[#FF5A00]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setPage((prev) => (prev + 1) % totalPages)}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-[#0E0F13] shadow-sm transition hover:border-orange-500 hover:text-[#FF5A00]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-3xl glass-light p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-400/60 hover:shadow-[0_24px_60px_rgba(255,90,0,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-[#FF5A00]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-[#FF5A00]">
                    {item.resultBadge}
                  </span>
                </div>

                <Quote className="mt-5 h-7 w-7 text-orange-500/25" />
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-zinc-200/80 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl orange-gradient-bg text-sm font-extrabold text-white shadow-md shadow-orange-500/25">
                  {item.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0E0F13]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {item.role}, {item.company}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#FF5A00]">
                    {item.serviceUsed}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Page Indicator Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPage(idx)}
              aria-label={`Show testimonial page ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                page === idx
                  ? "w-8 orange-gradient-bg"
                  : "w-2 bg-zinc-300 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
