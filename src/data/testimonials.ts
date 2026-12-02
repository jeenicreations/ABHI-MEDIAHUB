/**
 * Client Testimonials Data (Easily Editable Sample Content).
 *
 * Edit, add, or reorder client testimonials in this array.
 * Every card in the Testimonials section automatically updates from here.
 */

export interface ClientTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  serviceUsed: string;
  rating: number;
  resultBadge: string;
  quote: string;
  initials: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "testimonial-1",
    name: "Aarav Mehta",
    role: "Founder & CEO",
    company: "Velora Botanicals",
    serviceUsed: "Meta Ads & AI Video Ads",
    rating: 5,
    resultBadge: "6.4x ROAS Achieved",
    quote:
      "ABHI MEDIA HUB completely transformed our paid acquisition. Their AI video ads outperformed every studio shoot we had done previously, taking us from stagnant sales to a consistent 6.4x ROAS in 60 days.",
    initials: "AM",
  },
  {
    id: "testimonial-2",
    name: "Sophia Al-Mansoor",
    role: "Managing Director",
    company: "Aurelia Residences",
    serviceUsed: "Lead Generation & WhatsApp Marketing",
    rating: 5,
    resultBadge: "1,450+ Qualified Leads",
    quote:
      "What sets ABHI MEDIA HUB apart is speed and accountability. Their landing pages combined with automated WhatsApp qualification doubled our booked private viewings within the very first month.",
    initials: "SA",
  },
  {
    id: "testimonial-3",
    name: "Rohan Kapoor",
    role: "Co-Founder",
    company: "Apex Aesthetics",
    serviceUsed: "Website Development & SEO",
    rating: 5,
    resultBadge: "+310% Organic Growth",
    quote:
      "Our old website looked dated and cost us patients. ABHI MEDIA HUB built an ultra-fast luxury website and ranked our clinics in the top 3 on Google Maps across every service keyword.",
    initials: "RK",
  },
  {
    id: "testimonial-4",
    name: "Elena Rostova",
    role: "Head of Brand",
    company: "Krono Horology",
    serviceUsed: "Branding, Logo & Social Media",
    rating: 5,
    resultBadge: "+82% Avg. Order Value",
    quote:
      "From our bespoke monogram and packaging to our launch reels, their creative direction feels truly international. Our brand perception elevated overnight and customers happily pay premium pricing.",
    initials: "ER",
  },
  {
    id: "testimonial-5",
    name: "Vikramaditya Nair",
    role: "Director of Growth",
    company: "PayPulse Global",
    serviceUsed: "Google Ads & B2B Funnels",
    rating: 5,
    resultBadge: "-41% Cost Per Demo",
    quote:
      "Transparent metrics, proactive weekly optimizations, and sharp copywriting. They cut our Google Ads cost per qualified SaaS demo by 41% while scaling pipeline volume every quarter.",
    initials: "VN",
  },
  {
    id: "testimonial-6",
    name: "Neha Sharma",
    role: "Owner",
    company: "Luxe Studio Salon & Academy",
    serviceUsed: "Business Promotion & Reels",
    rating: 5,
    resultBadge: "3x Monthly Bookings",
    quote:
      "Their social media team turned our Instagram into our #1 booking source. The graphic design, reels editing, and WhatsApp promotional broadcasts keep our chairs booked weeks in advance.",
    initials: "NS",
  },
];
