import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { AGENCY_SERVICES } from "@/data/services";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return <Instagram className="h-4 w-4" />;
    case "Facebook":
      return <Facebook className="h-4 w-4" />;
    case "LinkedIn":
      return <Linkedin className="h-4 w-4" />;
    case "YouTube":
      return <Youtube className="h-4 w-4" />;
    default:
      return <Twitter className="h-4 w-4" />;
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0A0B0E] text-zinc-300">
      {/* Top Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FF5A00]/70 to-transparent" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[480px] -translate-x-1/2 rounded-full bg-[#FF5A00]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top CTA Banner inside Footer */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl glass-dark-orange p-7 sm:p-9 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
              Ready To Scale?
            </p>
            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s Turn Your Brand Into A Market Leader.
            </h3>
            <p className="mt-2 max-w-xl text-sm text-zinc-300">
              {SITE_CONFIG.tagline} Book a complimentary strategy review with our growth architects today.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(
                "Hi ABHI MEDIA HUB! I want to discuss scaling my business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>WhatsApp Direct</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl orange-gradient-bg px-5 py-3 text-sm font-bold text-white orange-glow-shadow transition hover:-translate-y-0.5"
            >
              <span>Book Growth Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {SITE_CONFIG.companyName} is an international performance marketing,
              AI creative production, and web engineering agency built for
              ambitious brands seeking measurable growth.
            </p>
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
              {SITE_CONFIG.tagline}
            </p>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE_CONFIG.companyName} on ${social.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5A00]/60 hover:bg-[#FF5A00]/15 hover:text-white"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#home"
                  className="text-zinc-400 transition hover:text-orange-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-zinc-400 transition hover:text-orange-400"
                >
                  About Agency
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-zinc-400 transition hover:text-orange-400"
                >
                  All 12 Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-zinc-400 transition hover:text-orange-400"
                >
                  Portfolio &amp; Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/#process"
                  className="text-zinc-400 transition hover:text-orange-400"
                >
                  Work Process
                </Link>
              </li>
              <li>
                <Link
                  href="/#testimonials"
                  className="text-zinc-400 transition hover:text-orange-400"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-zinc-400 transition hover:text-orange-400"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Core Services
            </h4>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {AGENCY_SERVICES.slice(0, 8).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-zinc-400 transition hover:text-orange-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-semibold text-orange-400 hover:text-orange-300"
                >
                  <span>Explore All 12 Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Contact Desk
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                <a
                  href={`tel:${SITE_CONFIG.contact.displayPhone.replace(/\s+/g, "")}`}
                  className="transition hover:text-white"
                >
                  {SITE_CONFIG.contact.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="transition hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                <a
                  href={SITE_CONFIG.socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  {SITE_CONFIG.socials[0].handle}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                <span>{SITE_CONFIG.contact.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition hover:text-zinc-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-zinc-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
