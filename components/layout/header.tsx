"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";

function HeartCheckIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:scale-110"
    >
      <path
        d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z"
        fill="url(#logo-grad)"
        opacity="0.15"
      />
      <path
        d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z"
        stroke="url(#logo-grad)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 10.5L11 12.5L15 8.5" stroke="url(#logo-grad)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="logo-grad" x1="12" y1="4" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--ember)" />
          <stop offset="1" stopColor="var(--rose)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) setMobileOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isSolid = scrolled || mobileOpen;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:px-6 md:pt-5">
      <div
        className={[
          "pointer-events-auto relative w-full max-w-6xl rounded-2xl transition-all duration-500 md:rounded-full",
          isSolid
            ? "border border-line bg-card/85 py-1 shadow-pop backdrop-blur-xl"
            : "border border-transparent bg-transparent py-2",
        ].join(" ")}
      >
        <div className="flex h-12 items-center justify-between px-4 md:h-13 md:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-lg"
            aria-label="Couple Todo — Home"
            onClick={() => setMobileOpen(false)}
          >
            <HeartCheckIcon />
            <span className="font-display text-xl font-semibold tracking-tight text-ink">
              Couple&nbsp;Todo
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex" aria-label="Main">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={[
                    "relative rounded-full px-4 py-2 text-sm font-bold transition-colors duration-300",
                    isActive ? "bg-raise text-ink" : "text-soft hover:text-ink",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/download"
            className="hidden h-10 items-center justify-center rounded-full bg-ember px-5 text-sm font-bold text-white shadow-[0_6px_16px_-6px_var(--ember)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ember-deep md:inline-flex"
          >
            Get the app
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="-mr-2 rounded-full p-2 text-ink transition-colors duration-300 hover:bg-raise md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <line x1="4" y1="16" x2="20" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={[
            "absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl border transition-all duration-400 ease-out md:hidden",
            mobileOpen
              ? "max-h-105 border-line bg-card opacity-100 shadow-pop backdrop-blur-xl"
              : "pointer-events-none max-h-0 -translate-y-2 border-transparent opacity-0",
          ].join(" ")}
        >
          <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={[
                    "rounded-xl px-4 py-3.5 text-base font-bold transition-colors duration-300",
                    isActive ? "bg-raise text-ink" : "text-soft hover:bg-raise/60 hover:text-ink",
                  ].join(" ")}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-line pt-4">
              <Link
                href="/download"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 w-full items-center justify-center rounded-xl bg-ember text-base font-bold text-white shadow-[0_6px_16px_-6px_var(--ember)] transition-transform active:scale-[0.98]"
              >
                Download free
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
