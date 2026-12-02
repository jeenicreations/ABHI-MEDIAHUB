import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  href?: string;
}

export function BrandLogo({
  variant = "dark",
  showTagline = false,
  href = "/#home",
}: BrandLogoProps) {
  const textColor = variant === "dark" ? "text-white" : "text-[#0E0F13]";
  const subColor =
    variant === "dark" ? "text-zinc-400" : "text-zinc-500";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="ABHI MEDIA HUB Home"
    >
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl orange-gradient-bg shadow-lg shadow-orange-500/30 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M18 5L30 29H23.8L18 16.8L12.2 29H6L18 5Z"
            fill="white"
          />
          <path
            d="M14.5 23.5H21.5L18 16.2L14.5 23.5Z"
            fill="#0E0F13"
            fillOpacity="0.85"
          />
          <circle cx="28.5" cy="8.5" r="2.5" fill="#FFE0CC" />
        </svg>
        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/30" />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`text-base sm:text-lg font-extrabold tracking-tight ${textColor}`}
        >
          ABHI{" "}
          <span className="orange-gradient-text font-extrabold">MEDIA HUB</span>
        </span>
        {showTagline ? (
          <span className={`mt-1 text-[10px] font-medium tracking-wider uppercase ${subColor}`}>
            Creative Ideas · Real Growth
          </span>
        ) : (
          <span className={`mt-0.5 text-[10px] font-semibold tracking-[0.2em] uppercase ${subColor}`}>
            Digital Growth Agency
          </span>
        )}
      </div>
    </Link>
  );
}
