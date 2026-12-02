"use client";

import { useState } from "react";
import { CheckCircle2, Compass } from "lucide-react";
import { WORK_PROCESS } from "@/data/process";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#0E0F13] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-charcoal opacity-45" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5A00]/12 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
            <Compass className="h-3.5 w-3.5 text-[#FF5A00]" />
            <span>Our Work Process</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.8rem]">
            From Audit To Scale In{" "}
            <span className="orange-gradient-text">Four Precision Phases.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            A battle-tested agency operating system designed to eliminate
            guesswork, accelerate launch speed, and compound your return on
            marketing investment.
          </p>
        </div>

        {/* Interactive 4-Step Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-4">
          {WORK_PROCESS.map((phase, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <div
                key={phase.step}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`group relative cursor-pointer rounded-3xl p-6 transition-all duration-400 ${
                  isSelected
                    ? "glass-dark-orange -translate-y-1.5 shadow-[0_24px_60px_rgba(255,90,0,0.2)]"
                    : "glass-dark hover:-translate-y-1 hover:border-orange-500/35"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-base font-black transition-all ${
                      isSelected
                        ? "orange-gradient-bg text-white shadow-lg shadow-orange-500/35"
                        : "border border-white/15 bg-white/[0.06] text-orange-400"
                    }`}
                  >
                    {phase.step}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-bold text-zinc-300">
                    {phase.duration}
                  </span>
                </div>

                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-400">
                  {phase.subtitle}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white">
                  {phase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {phase.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {phase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
