"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Početna" },
  { href: "/menu", label: "Meni" },
  { href: "/gallery", label: "Galerija" },
  { href: "/contact", label: "Kontakt" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled || !isHome
            ? "bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#D6CABB] shadow-sm"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none group"
            aria-label="Taverna Sat – početna"
          >
            <span
              className={[
                "font-display text-2xl font-semibold tracking-wide transition-colors duration-300",
                scrolled || !isHome ? "text-[#1C1917]" : "text-[#FAFAF8]",
              ].join(" ")}
            >
              Taverna Sat
            </span>
            <span
              className={[
                "text-[10px] font-body tracking-[0.25em] uppercase transition-colors duration-300",
                scrolled || !isHome ? "text-[#BFA275]" : "text-[#D4B896]",
              ].join(" ")}
            >
              Restaurant &amp; Bar
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigacija">
            {links.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={[
                    "relative text-sm tracking-widest uppercase font-body font-medium transition-colors duration-300",
                    "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-[#BFA275]",
                    "after:transition-all after:duration-300",
                    active
                      ? "after:w-full"
                      : "after:w-0 hover:after:w-full",
                    scrolled || !isHome
                      ? active
                        ? "text-[#BFA275]"
                        : "text-[#1C1917] hover:text-[#BFA275]"
                      : active
                      ? "text-[#D4B896]"
                      : "text-[#FAFAF8]/80 hover:text-[#FAFAF8]",
                  ].join(" ")}
                >
                  {label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className={[
                "ml-4 px-6 py-2.5 text-xs tracking-widest uppercase font-body font-semibold",
                "border transition-all duration-300 rounded-none",
                scrolled || !isHome
                  ? "border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAFAF8]"
                  : "border-[#FAFAF8]/60 text-[#FAFAF8] hover:bg-[#FAFAF8]/10",
              ].join(" ")}
            >
              Rezervacija
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className={[
              "md:hidden flex flex-col gap-[5px] p-2 group",
              scrolled || !isHome ? "text-[#1C1917]" : "text-[#FAFAF8]",
            ].join(" ")}
            aria-label={mobileOpen ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={mobileOpen}
          >
            <span
              className={[
                "block w-6 h-px bg-current transition-all duration-300",
                mobileOpen ? "translate-y-[7px] rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-6 h-px bg-current transition-all duration-300",
                mobileOpen ? "opacity-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-6 h-px bg-current transition-all duration-300",
                mobileOpen ? "-translate-y-[7px] -rotate-45" : "",
              ].join(" ")}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={[
          "fixed inset-0 z-40 md:hidden transition-all duration-500",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className={[
            "absolute inset-0 bg-[#1C1917]/70 transition-opacity duration-500",
            mobileOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
          onClick={() => setMobileOpen(false)}
        />
        {/* Panel */}
        <nav
          className={[
            "absolute top-0 right-0 h-full w-72 bg-[#FAFAF8] flex flex-col",
            "pt-24 px-10 pb-10 gap-1 transition-transform duration-500",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={[
                  "py-4 text-base tracking-widest uppercase font-body font-medium",
                  "border-b border-[#E8E0D5] transition-colors duration-200",
                  active ? "text-[#BFA275]" : "text-[#1C1917] hover:text-[#BFA275]",
                ].join(" ")}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-6 px-6 py-3 text-xs tracking-widest uppercase font-body font-semibold border border-[#1C1917] text-center text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAFAF8] transition-all duration-300"
          >
            Rezervacija
          </Link>
          <a
            href="https://www.instagram.com/tavernasat/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto text-xs tracking-widest uppercase text-[#BFA275] hover:text-[#1C1917] transition-colors"
          >
            @tavernasat
          </a>
        </nav>
      </div>
    </>
  );
}
