"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  return (
    <>
      {/* ─── Sticky Header ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-dark-300/80 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_1px_40px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">

          {/* ── Left: Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Appwrite home"
          >
            <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
              <rect width="32" height="32" rx="8" fill="#fd366e" />
              <path
                d="M8 11L16 7L24 11V21L16 25L8 21V11Z"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M16 7V25M8 11L24 21M24 11L8 21"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-white font-bold text-xl tracking-tight group-hover:text-brand-pink transition-colors duration-200">
              Appwrite
            </span>
          </Link>

          {/* ── Center: Nav links (desktop) ── */}
          <ul className="hidden lg:flex items-center gap-1 mx-auto">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-white/60 hover:text-white rounded-lg hover:bg-white/[0.06] transition-all duration-150 group"
                >
                  {link.label}
                  {/* Subtle underline accent on hover */}
                  <span className="absolute inset-x-4 bottom-1.5 h-px bg-brand-pink scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* ── Right: CTA (desktop) ── */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 ml-auto lg:ml-0">
            <Link
              href="#"
              className="text-sm font-medium text-white/60 hover:text-white transition-colors duration-150"
            >
              Sign in
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 bg-brand-pink hover:bg-brand-pink-dark text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-glow-sm hover:shadow-glow transition-all duration-200 active:scale-[0.97]"
            >
              Get Started
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          {/* ── Right: Hamburger (mobile) ── */}
          <button
            id="mobile-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            className="lg:hidden ml-auto p-2 -mr-1 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.06] transition-all duration-150"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* ─── Mobile Drawer Overlay ─── */}
      {/* Backdrop */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Slide-out panel (from right) */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[70] w-[300px] bg-dark-100/95 backdrop-blur-2xl border-l border-white/[0.08] shadow-[−8px_0_40px_rgba(0,0,0,0.5)] flex flex-col transition-transform duration-300 ease-out lg:hidden ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.07] shrink-0">
          <Link
            href="/"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-2"
          >
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
              <rect width="32" height="32" rx="8" fill="#fd366e" />
              <path d="M8 11L16 7L24 11V21L16 25L8 21V11Z" stroke="white" strokeWidth="2" strokeLinejoin="round" fill="none" />
              <path d="M16 7V25M8 11L24 21M24 11L8 21" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-white font-bold text-lg">Appwrite</span>
          </Link>

          {/* Close button */}
          <button
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.07] transition-all duration-150"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer nav links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-base font-medium text-white/65 hover:text-white hover:bg-white/[0.06] rounded-xl transition-all duration-150 group"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {link.label}
              <svg
                className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-0.5 transition-all duration-150"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          ))}
        </nav>

        {/* Drawer footer CTAs */}
        <div className="px-4 pb-8 pt-4 border-t border-white/[0.07] space-y-3 shrink-0">
          <Link
            href="#"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white border border-white/[0.12] hover:border-white/20 rounded-xl transition-all duration-150 hover:bg-white/[0.04]"
          >
            Sign in
          </Link>
          <Link
            href="#"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-brand-pink hover:bg-brand-pink-dark text-white text-sm font-semibold rounded-xl shadow-glow-sm hover:shadow-glow transition-all duration-200 active:scale-[0.97]"
          >
            Get Started
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </aside>
    </>
  );
}
