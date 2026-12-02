"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      if (pathname === "/") {
        const sections = SITE_CONFIG.navLinks.map((l) => l.sectionId);
        let current = "home";
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 140) {
              current = id;
            }
          }
        }
        setActiveHash(current);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        setMobileOpen(false);
      }
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6 transition-all duration-500 ${
            scrolled
              ? "bg-[#0E0F13]/82 backdrop-blur-2xl border border-white/12 shadow-[0_16px_48px_rgba(0,0,0,0.45)]"
              : "bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.25)]"
          }`}
        >
          <BrandLogo variant="dark" />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                pathname === "/"
                  ? activeHash === item.sectionId
                  : pathname.startsWith(`/${item.sectionId}`);

              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white bg-white/10"
                      : "text-zinc-300 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-[#FF5A00]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/15"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="group inline-flex items-center gap-1.5 rounded-xl orange-gradient-bg px-4 py-2.5 text-xs font-bold tracking-wide text-white orange-glow-shadow transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Get Free Audit</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] p-2.5 text-white transition hover:bg-white/15"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Glass Drawer */}
        {mobileOpen && (
          <div className="mt-2.5 rounded-2xl bg-[#111319]/95 p-5 backdrop-blur-2xl border border-white/12 shadow-2xl lg:hidden">
            <div className="flex flex-col space-y-1">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-white/8 hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-orange-400" />
                </Link>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="flex items-center justify-center gap-2 rounded-xl orange-gradient-bg px-4 py-3 text-sm font-bold text-white orange-glow-shadow"
              >
                <span>Start Your Growth</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
