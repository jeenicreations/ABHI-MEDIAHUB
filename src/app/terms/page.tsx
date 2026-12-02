import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="min-h-[70vh] bg-[#0E0F13] pt-36 pb-20 text-zinc-300">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-zinc-400">
          All creative, advertising, branding, SEO, and web engineering
          engagements with {SITE_CONFIG.companyName} are governed by a mutually
          signed Statement of Work outlining deliverables, timelines, ad-spend
          ownership, and reporting milestones.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          For commercial inquiries, contact{" "}
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="text-orange-400 underline"
          >
            {SITE_CONFIG.contact.email}
          </a>
          .
        </p>
        <Link
          href="/"
          className="mt-8 inline-block text-sm font-bold text-orange-400 hover:text-orange-300"
        >
          &larr; Return to Home
        </Link>
      </div>
    </div>
  );
}
