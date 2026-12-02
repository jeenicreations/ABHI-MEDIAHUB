import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  Target,
} from "lucide-react";
import { AGENCY_SERVICES, getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return AGENCY_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: `${service.title} by ${SITE_CONFIG.companyName}: ${service.description}`,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = AGENCY_SERVICES.filter(
    (s) => s.slug !== service.slug && s.category === service.category
  ).slice(0, 3);

  return (
    <div className="pt-24 bg-[#0E0F13]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid-charcoal opacity-50" />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#FF5A00]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 transition hover:text-orange-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All 12 Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
                <Sparkles className="h-3.5 w-3.5 text-[#FF5A00]" />
                <span>{service.category}</span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-3 text-lg font-semibold orange-gradient-text">
                {service.tagline}
              </p>
              <p className="mt-5 text-base leading-relaxed text-zinc-300">
                {service.longDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-2xl orange-gradient-bg px-6 py-3.5 text-sm font-bold text-white orange-glow-shadow transition hover:-translate-y-0.5"
                >
                  <span>Request {service.title} Proposal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hi ABHI MEDIA HUB! I would like details and pricing for ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-emerald-400/50 hover:bg-emerald-500/15"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Metadata Glass Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl glass-dark-orange p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl orange-gradient-bg text-white shadow-lg shadow-orange-500/35">
                    <ServiceIcon icon={service.icon} className="h-7 w-7" />
                  </div>
                  <span className="rounded-full border border-orange-500/35 bg-orange-500/15 px-3.5 py-1.5 text-xs font-bold text-orange-300">
                    {service.metricBadge}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Delivery Timeline
                      </p>
                      <p className="mt-0.5 font-bold text-white">
                        {service.timeline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Ideal For
                      </p>
                      <p className="mt-0.5 font-bold text-white">
                        {service.idealFor}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Outcomes */}
      <section className="bg-white py-16 text-[#0E0F13] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl glass-light p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
                What&apos;s Included
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0E0F13]">
                Core Deliverables
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-zinc-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#0E0F13] p-7 text-white sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Business Value
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-white">
                Expected Growth Outcomes
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-zinc-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="mt-14">
              <h3 className="text-xl font-extrabold text-[#0E0F13]">
                Complementary {service.category} Capabilities
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/services/${rel.slug}`}
                    className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-5 transition hover:-translate-y-1 hover:border-orange-400 hover:bg-white hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0E0F13] group-hover:text-[#FF5A00]">
                        {rel.title}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-[#FF5A00]" />
                    </div>
                    <p className="mt-2 text-xs text-zinc-600">{rel.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ContactSection preselectedService={service.title} />
    </div>
  );
}
