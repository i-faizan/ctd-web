import Link from "next/link";
import { FOOTER_LINKS, SITE_TAGLINE } from "@/lib/constants";
import { StoreBadges } from "@/components/store-badges";

function HeartCheckIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z"
        fill="#F05A22"
        opacity="0.3"
      />
      <path
        d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z"
        stroke="#F05A22"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 9.5L11 11.5L15 7.5"
        stroke="#F05A22"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  const linkCategories = Object.entries(FOOTER_LINKS) as [
    keyof typeof FOOTER_LINKS,
    (typeof FOOTER_LINKS)[keyof typeof FOOTER_LINKS],
  ][];

  return (
    <footer className="bg-[#0F172A] text-white">
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A22] rounded-lg mb-3"
              aria-label="Couple Todo — Home"
            >
              <HeartCheckIcon />
              <span className="text-lg font-bold tracking-tight text-[#F05A22]">
                Couple Todo
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              {SITE_TAGLINE}. The beautifully simple app built for two people
              managing a life together.
            </p>

            {/* Store badges */}
            <StoreBadges size="sm" />
          </div>

          {/* Link columns */}
          <nav
            className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-8"
            aria-label="Footer navigation"
          >
            {linkCategories.map(([category, links]) => (
              <div key={category}>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                  {category}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:text-[#F05A22]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            &copy; 2026 Couple Todo. Made with{" "}
            <span className="text-[#F05A22]" aria-label="love">
              ♥
            </span>{" "}
            for couples everywhere.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <Link
              href="/privacy"
              className="hover:text-slate-400 transition-colors duration-150 focus-visible:outline-none focus-visible:text-[#F05A22]"
            >
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/terms"
              className="hover:text-slate-400 transition-colors duration-150 focus-visible:outline-none focus-visible:text-[#F05A22]"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
