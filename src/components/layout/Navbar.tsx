"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { useScrollThreshold } from "@/lib/hooks/useScrollThreshold";
import MobileMenu from "@/components/layout/MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrollThreshold(20);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const prevDrawer = useRef(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (prevDrawer.current && !drawerOpen) {
      menuBtnRef.current?.focus();
    }
    prevDrawer.current = drawerOpen;
  }, [drawerOpen]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition duration-300",
          scrolled
            ? "bg-white/5 backdrop-blur-md border-b border-white/10 shadow-[0_1px_40px_rgba(0,0,0,0.45)]"
            : "bg-transparent"
        )}
      >
        <nav
          aria-label="Main"
          className="max-w-7xl mx-auto px-[24px] sm:px-[32px] lg:px-[40px] h-[72px] flex items-center"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Clikkle home"
          >
            <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8" aria-hidden>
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
              Clikkle
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-[24px] mx-auto">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "group relative px-[12px] py-[8px] text-[14px] font-medium rounded-lg transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-300",
                    isActive(link.href)
                      ? "text-white bg-white/[0.08]"
                      : "text-white/60 hover:text-white hover:bg-white/[0.06]"
                  )}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-[12px] bottom-[6px] h-px bg-brand-pink rounded-full transition-transform duration-200 origin-left",
                      isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-[16px] shrink-0 ml-auto lg:ml-0">
            <Link
              href="/contact"
              className="text-[14px] font-medium text-white/60 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-md px-[4px]"
            >
              Sign in
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-[8px] h-[40px] bg-primary hover:bg-brand-pink-dark text-white text-[14px] font-semibold px-[16px] rounded-lg shadow-glow-sm hover:shadow-glow transition duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              Get Started
              <ArrowRight className="w-3.5 h-3.5" aria-hidden />
            </Link>
          </div>

          <button
            ref={menuBtnRef}
            id="mobile-menu-btn"
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            className="lg:hidden ml-auto p-2 -mr-1 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.06] transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <Menu className="w-5 h-5" aria-hidden />
          </button>
        </nav>
      </header>

      <MobileMenu
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        isActive={isActive}
      />
    </>
  );
}
