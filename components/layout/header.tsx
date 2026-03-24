"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

function HeartCheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform group-hover:scale-110">
      <path d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z" fill="url(#paint0_linear)" opacity="0.2" />
      <path d="M12 21C12 21 3 15.5 3 9C3 6.24 5.24 4 8 4C9.67 4 11.16 4.82 12 6.08C12.84 4.82 14.33 4 16 4C18.76 4 21 6.24 21 9C21 15.5 12 21 12 21Z" stroke="url(#paint0_linear)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 10.5L11 12.5L15 8.5" stroke="url(#paint0_linear)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="paint0_linear" x1="12" y1="4" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F05A22" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300">
      <line x1="4" y1="8" x2="20" y2="8" />
      <line x1="4" y1="16" x2="20" y2="16" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 rotate-90 scale-110">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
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
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 md:px-6 pointer-events-none">
      <div 
        className={[
          "pointer-events-auto w-full max-w-6xl rounded-2xl md:rounded-full transition-all duration-500 relative",
          isScrolled
            ? "bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] border border-slate-200/60 dark:border-slate-700/50 py-1"
            : "bg-transparent border border-transparent py-2"
        ].join(" ")}
      >
        <div className="flex h-12 md:h-14 items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:outline-none rounded-lg"
            aria-label="Couple Todo — Home"
            onClick={() => setMobileOpen(false)}
          >
            <HeartCheckIcon />
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Couple Todo
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 xl:gap-2 absolute left-1/2 -translate-x-1/2" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "relative px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 focus-visible:outline-none",
                    isActive 
                      ? "text-slate-900 dark:text-white" 
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  ].join(" ")}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-slate-100/80 dark:bg-slate-800/80 rounded-full -z-10 animate-in zoom-in-95 duration-300"></span>
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/download"
              className="inline-flex h-10 items-center justify-center rounded-full bg-slate-900 dark:bg-white px-5 text-sm font-bold text-white dark:text-slate-900 shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              Get the App
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className={[
              "md:hidden p-2 -mr-2 rounded-full transition-colors duration-300 focus-visible:outline-none",
              isScrolled
                ? "text-slate-700 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-slate-800/80"
                : "text-slate-900 hover:bg-white/10 dark:text-white dark:hover:bg-white/10",
            ].join(" ")}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        <div
          id="mobile-menu"
          className={[
            "md:hidden overflow-hidden transition-all duration-500 ease-in-out absolute top-full left-0 right-0 mt-2 mx-auto w-[calc(100%-1rem)] rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800",
            mobileOpen ? "max-h-[400px] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4 pointer-events-none",
          ].join(" ")}
          aria-hidden={!mobileOpen}
        >
          <nav
            className="flex flex-col p-4 gap-2"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "px-4 py-3.5 rounded-xl text-base font-bold transition-colors duration-300",
                    isActive 
                      ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white" 
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/50"
                  ].join(" ")}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Link
                href="/download"
                onClick={() => setMobileOpen(false)}
                className="flex w-full h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#F05A22] to-[#ec4899] text-base font-bold text-white shadow-md active:scale-95 transition-transform"
              >
                Download Free
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
