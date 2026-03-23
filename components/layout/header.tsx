"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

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
        opacity="0.2"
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

function MenuIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 16);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isScrolled = scrolled || mobileOpen;

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md shadow-sm border-b border-slate-100 dark:border-slate-800"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A22] rounded-lg"
            aria-label="Couple Todo — Home"
          >
            <HeartCheckIcon />
            <span className="text-lg font-bold tracking-tight text-[#F05A22]">
              Couple Todo
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A22]",
                  isScrolled
                    ? "text-slate-700 hover:text-[#F05A22] hover:bg-[#F05A22]/8 dark:text-slate-300 dark:hover:text-[#F05A22]"
                    : "text-slate-900/80 hover:text-[#F05A22] hover:bg-white/10 dark:text-white/80 dark:hover:text-[#F05A22]",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button href="/download" variant="primary" size="sm">
              Download Free
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className={[
              "md:hidden p-2 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A22]",
              isScrolled
                ? "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                : "text-slate-900 hover:bg-white/10 dark:text-white",
            ].join(" ")}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={[
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white dark:bg-[#0F172A] border-t border-slate-100 dark:border-slate-800",
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
        aria-hidden={!mobileOpen}
      >
        <nav
          className="flex flex-col px-4 pt-3 pb-5 gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-3 rounded-xl text-sm font-medium text-slate-700 hover:text-[#F05A22] hover:bg-[#F05A22]/8 dark:text-slate-300 dark:hover:text-[#F05A22] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A22]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button
              href="/download"
              variant="primary"
              size="md"
              className="w-full"
            >
              Download Free
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
