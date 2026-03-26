"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
};

export default function MobileMenu({ open, onClose, isActive }: MobileMenuProps) {
  const panelRef = useRef<HTMLElement>(null);
  useFocusTrap(panelRef, open);

  return (
    <>
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-out lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[70] w-[min(100vw-2rem,300px)] bg-dark-100/95 backdrop-blur-2xl border-l border-white/[0.08] flex flex-col transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
        aria-label="Mobile navigation"
        aria-modal="true"
        role="dialog"
        id="mobile-drawer"
      >
        <div className="flex items-center justify-between px-5 h-20 border-b border-white/[0.07] shrink-0">
          <Link href="/" onClick={onClose} className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden>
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
            <span className="text-white font-bold text-lg">Appwrite</span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.07] transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <X className="w-5 h-5" aria-hidden />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                "flex items-center justify-between px-4 py-3 text-base font-medium rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-inset",
                isActive(link.href)
                  ? "text-white bg-white/[0.08]"
                  : "text-white/65 hover:text-white hover:bg-white/[0.06]"
              )}
            >
              {link.label}
              <ArrowRight className="w-4 h-4 text-white/20" aria-hidden />
            </Link>
          ))}
        </nav>

        <div className="px-4 pb-8 pt-4 border-t border-white/[0.07] space-y-3 shrink-0">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white border border-white/[0.12] hover:border-white/20 rounded-xl transition duration-150 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            Sign in
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-primary hover:bg-brand-pink-dark text-white text-sm font-semibold rounded-xl shadow-glow-sm hover:shadow-glow transition duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            Get Started
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </aside>
    </>
  );
}
