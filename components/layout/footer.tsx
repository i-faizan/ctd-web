import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/constants";
import { StoreBadges } from "@/components/store-badges";

export function Footer() {
  const linkCategories = Object.entries(FOOTER_LINKS) as [
    keyof typeof FOOTER_LINKS,
    (typeof FOOTER_LINKS)[keyof typeof FOOTER_LINKS],
  ][];

  return (
    <footer className="grain relative overflow-hidden bg-[#1a1410] text-[#f4ede5]">
      {/* Warm glow along the top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-240 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,var(--ember)_0%,transparent_70%)] opacity-15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-12 pt-20 lg:px-8 lg:pt-24">
        {/* Big sign-off */}
        <div className="mb-16 flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-display font-semibold text-balance">
              Do life{" "}
              <em className="underline-swash italic text-[#ff8a56]">together</em>.
            </p>
            <p className="mt-5 max-w-md text-lg font-medium text-[#b8aca1]">
              The beautifully simple to-do app for two people running one life.
            </p>
          </div>
          <StoreBadges size="md" variant="light" />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 xl:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg" aria-label="Couple Todo — Home">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z"
                  stroke="#ff8a56"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M9 10.5L11 12.5L15 8.5" stroke="#ff8a56" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-display text-xl font-semibold tracking-tight">Couple Todo</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-[#8d8175]">
              Private by design. Free forever. Built by a couple, for couples —
              because group-chat logistics shouldn&apos;t be a relationship skill.
            </p>
          </div>

          {/* Link columns */}
          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-3" aria-label="Footer">
            {linkCategories.map(([category, links]) => (
              <div key={category}>
                <h3 className="mb-5 font-display text-sm font-semibold italic tracking-wide text-[#b8aca1]">
                  {category}
                </h3>
                <ul className="flex flex-col gap-3.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-[#8d8175] transition-colors duration-300 hover:text-white"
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
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row lg:px-8">
          <p className="text-center text-sm font-medium text-[#8d8175] md:text-left">
            &copy; {new Date().getFullYear()} Couple Todo. Made with{" "}
            <span className="inline-block animate-heartbeat text-[#ff8a56]" aria-label="love">
              ♥
            </span>{" "}
            for couples everywhere.
          </p>
          <div className="flex items-center gap-6 text-sm font-medium text-[#8d8175]">
            <Link href="/privacy" className="transition-colors duration-300 hover:text-white">
              Privacy
            </Link>
            <span aria-hidden className="h-1 w-1 rounded-full bg-white/20" />
            <Link href="/terms" className="transition-colors duration-300 hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
