import Link from "next/link";
import { FOOTER_LINKS, SITE_TAGLINE } from "@/lib/constants";
import { StoreBadges } from "@/components/store-badges";

function HeartCheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform group-hover:scale-110">
      <path d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z" fill="url(#paint0_linear_footer)" opacity="0.2" />
      <path d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z" stroke="url(#paint0_linear_footer)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 10.5L11 12.5L15 8.5" stroke="url(#paint0_linear_footer)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="paint0_linear_footer" x1="12" y1="4" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F05A22" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Footer() {
  const linkCategories = Object.entries(FOOTER_LINKS) as [
    keyof typeof FOOTER_LINKS,
    (typeof FOOTER_LINKS)[keyof typeof FOOTER_LINKS],
  ][];

  return (
    <footer className="relative bg-[#020617] text-white overflow-hidden border-t border-slate-800/80">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-t from-transparent to-[#F05A22]/5 blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F05A22] to-transparent opacity-20"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-24 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 xl:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 focus-visible:outline-none rounded-lg mb-6"
              aria-label="Couple Todo — Home"
            >
              <HeartCheckIcon />
              <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-[#F05A22] transition-colors duration-300">
                Couple Todo
              </span>
            </Link>

            <p className="text-slate-400 text-base font-medium leading-relaxed max-w-sm mb-8">
              {SITE_TAGLINE}. The beautifully simple app built for two people managing a life together.
            </p>

            <StoreBadges size="md" />
          </div>

          {/* Link columns */}
          <nav
            className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-8"
            aria-label="Footer navigation"
          >
            {linkCategories.map(([category, links]) => (
              <div key={category}>
                <h3 className="text-sm font-bold text-white tracking-wider mb-6">
                  {category}
                </h3>
                <ul className="flex flex-col gap-4">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-300 focus-visible:outline-none flex items-center group"
                      >
                        <span className="relative">
                          {link.label}
                          <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-[#F05A22] to-[#ec4899] transition-all duration-300 group-hover:w-full"></span>
                        </span>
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
      <div className="relative z-10 border-t border-slate-800/60 bg-slate-900/20 backdrop-blur-3xl">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} Couple Todo. Made with{" "}
            <span className="inline-block animate-pulse text-[#F05A22]" aria-label="love">
              ♥
            </span>{" "}
            for couples everywhere.
          </p>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors duration-300 focus-visible:outline-none"
            >
              Privacy
            </Link>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-slate-700"></span>
            <Link
              href="/terms"
              className="hover:text-white transition-colors duration-300 focus-visible:outline-none"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
