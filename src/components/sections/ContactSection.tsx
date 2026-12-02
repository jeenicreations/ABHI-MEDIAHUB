"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { AGENCY_SERVICES } from "@/data/services";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";

interface ContactSectionProps {
  preselectedService?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    service: preselectedService || AGENCY_SERVICES[0].title,
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormValues | null>(
    null
  );

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name (minimum 2 characters).";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      next.phone = "Enter a valid phone or WhatsApp number (7–15 digits).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Enter a valid email address (e.g. name@company.com).";
    }
    if (!form.service) {
      next.service = "Please choose a service.";
    }
    if (form.message.trim().length < 10) {
      next.message =
        "Please share at least 10 characters about your business goals.";
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setSubmitError(
          data.message || "Please review the highlighted fields and try again."
        );
        return;
      }

      setSubmittedRef(data.referenceId || "AMH-CONFIRMED");
      setSubmittedSnapshot(values);
      setValues({
        name: "",
        phone: "",
        email: "",
        service: AGENCY_SERVICES[0].title,
        message: "",
      });
      setErrors({});
    } catch {
      setSubmitError(
        "Unable to send right now. Please try again or reach us instantly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-zinc-500 backdrop-blur-md transition focus:outline-none focus:ring-2";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0E0F13] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-charcoal opacity-45" />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#FF5A00]/16 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Info & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              <span>Start Your Growth</span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Let&apos;s Architect Your Next{" "}
              <span className="orange-gradient-text">Breakthrough Campaign.</span>
            </h2>

            <p className="text-base leading-relaxed text-zinc-400">
              Tell us about your brand and revenue goals. A senior strategist
              from {SITE_CONFIG.companyName} will respond within 2 business
              hours with actionable insights.
            </p>

            {/* Instant WhatsApp Glass Card */}
            <div className="rounded-3xl glass-dark-orange p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                    Fastest Response
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Direct WhatsApp Strategy Desk
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                Prefer instant messaging? Start a direct WhatsApp conversation
                with our team at {SITE_CONFIG.contact.displayPhone}.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hi ABHI MEDIA HUB! I'm interested in ${values.service} for my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat Directly on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Centralized Contact Details */}
            <div className="space-y-4 rounded-3xl glass-dark p-6 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-[#FF5A00]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-400">
                    Call / WhatsApp
                  </p>
                  <a
                    href={`tel:${SITE_CONFIG.contact.displayPhone.replace(/\s+/g, "")}`}
                    className="font-bold text-white transition hover:text-orange-400"
                  >
                    {SITE_CONFIG.contact.displayPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-[#FF5A00]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-400">
                    Business Inquiries
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-bold text-white transition hover:text-orange-400"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-[#FF5A00]">
                  <Instagram className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-400">
                    Instagram
                  </p>
                  <a
                    href={SITE_CONFIG.socials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-white transition hover:text-orange-400"
                  >
                    {SITE_CONFIG.socials[0].handle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-[#FF5A00]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-400">
                    Headquarters
                  </p>
                  <p className="font-medium text-zinc-200">
                    {SITE_CONFIG.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-[#FF5A00]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-400">
                    Working Hours
                  </p>
                  <p className="font-medium text-zinc-200">
                    {SITE_CONFIG.contact.businessHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Glass Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] glass-dark p-6 sm:p-9">
              {submittedRef && submittedSnapshot ? (
                <div className="py-6 text-center sm:py-10">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl orange-gradient-bg text-white shadow-lg shadow-orange-500/35">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                    Inquiry Received · Ref #{submittedRef}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                    Thank You, {submittedSnapshot.name}!
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-300">
                    Your brief for{" "}
                    <span className="font-semibold text-white">
                      {submittedSnapshot.service}
                    </span>{" "}
                    has been routed to our strategy desk. We will reach out via{" "}
                    <span className="font-semibold text-white">
                      {submittedSnapshot.phone}
                    </span>{" "}
                    or{" "}
                    <span className="font-semibold text-white">
                      {submittedSnapshot.email}
                    </span>{" "}
                    shortly.
                  </p>

                  <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(
                        `Hi ABHI MEDIA HUB! I just submitted inquiry #${submittedRef} for ${submittedSnapshot.service}. Name: ${submittedSnapshot.name}, Phone: ${submittedSnapshot.phone}. Message: ${submittedSnapshot.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Fast-Track on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setSubmittedSnapshot(null);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/15"
                    >
                      <span>Send Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      Request A Custom Growth Proposal
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                      Fill in your details below — all fields are validated for
                      fast, accurate response.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-300"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        aria-invalid={Boolean(errors.name)}
                        className={`${inputBase} ${
                          errors.name
                            ? "border-red-500/70 focus:ring-red-500/40"
                            : "border-white/12 focus:border-[#FF5A00] focus:ring-[#FF5A00]/30"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputBase} ${
                          errors.phone
                            ? "border-red-500/70 focus:ring-red-500/40"
                            : "border-white/12 focus:border-[#FF5A00] focus:ring-[#FF5A00]/30"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                      >
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputBase} ${
                          errors.email
                            ? "border-red-500/70 focus:ring-red-500/40"
                            : "border-white/12 focus:border-[#FF5A00] focus:ring-[#FF5A00]/30"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(e) =>
                          handleChange("service", e.target.value)
                        }
                        aria-invalid={Boolean(errors.service)}
                        className={`${inputBase} bg-[#171922] ${
                          errors.service
                            ? "border-red-500/70 focus:ring-red-500/40"
                            : "border-white/12 focus:border-[#FF5A00] focus:ring-[#FF5A00]/30"
                        }`}
                      >
                        {AGENCY_SERVICES.map((svc) => (
                          <option
                            key={svc.id}
                            value={svc.title}
                            className="bg-[#14161E] text-white"
                          >
                            {svc.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                    >
                      Project Goals &amp; Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your business, monthly budget/goals, and timeline..."
                      aria-invalid={Boolean(errors.message)}
                      className={`${inputBase} resize-none ${
                        errors.message
                          ? "border-red-500/70 focus:ring-red-500/40"
                          : "border-white/12 focus:border-[#FF5A00] focus:ring-[#FF5A00]/30"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl orange-gradient-bg px-6 py-4 text-sm font-bold text-white orange-glow-shadow transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting Your Brief...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Get Free Marketing Proposal</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
