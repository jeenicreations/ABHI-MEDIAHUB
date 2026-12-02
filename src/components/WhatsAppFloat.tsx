"use client";

import { useState } from "react";
import { ArrowUpRight, MessageCircle, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";

const QUICK_TOPICS = [
  {
    label: "Scale Meta & Google Ads",
    message:
      "Hi ABHI MEDIA HUB! I want to scale my business with Instagram, Facebook & Google Ads.",
  },
  {
    label: "Website & SEO Growth",
    message:
      "Hi ABHI MEDIA HUB! I'm interested in Website Development & SEO Optimization.",
  },
  {
    label: "AI Video Ads & Branding",
    message:
      "Hi ABHI MEDIA HUB! Tell me more about AI Video Advertisements and Branding.",
  },
];

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 rounded-2xl bg-[#13151C]/95 p-4 text-white backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Instant Concierge
              </div>
              <p className="mt-0.5 text-sm font-bold text-white">
                {SITE_CONFIG.companyName}
              </p>
              <p className="text-xs text-zinc-400">
                Direct WhatsApp · {SITE_CONFIG.contact.displayPhone}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close WhatsApp concierge"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-3 text-xs text-zinc-300">
            Select a topic to open a pre-filled WhatsApp chat directly with our
            strategists:
          </p>

          <div className="mt-2.5 space-y-2">
            {QUICK_TOPICS.map((topic) => (
              <a
                key={topic.label}
                href={buildWhatsAppUrl(topic.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                  {topic.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            ))}
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Open Custom WhatsApp Chat</span>
          </a>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Chat on WhatsApp"
          className="group flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#12161E]/90 px-4 py-3 text-sm font-bold text-white backdrop-blur-xl shadow-[0_14px_38px_rgba(16,185,129,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-[0_18px_46px_rgba(16,185,129,0.45)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 transition-transform duration-300 group-hover:scale-110">
            <MessageCircle className="h-4 w-4 fill-current" />
          </span>
          <span className="hidden sm:inline pr-1">Chat on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
