"use client";

import { cn } from "@/lib/utils";
import { useActiveSection } from "@/lib/hooks/useActiveSection";

export type ProductSidebarItem = {
  id: string;
  label: string;
};

type ProductSidebarProps = {
  items: ProductSidebarItem[];
  ariaLabel?: string;
  className?: string;
  offsetTopPx?: number;
};

export default function ProductSidebar({
  items,
  ariaLabel = "On this page",
  className,
  offsetTopPx = 96,
}: ProductSidebarProps) {
  const activeId = useActiveSection(items.map((i) => i.id));

  function onClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav
      aria-label={ariaLabel}
      className={cn("hidden lg:block", className)}
      style={{ top: offsetTopPx }}
    >
      <div className="sticky" style={{ top: offsetTopPx }}>
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-white/35 mb-2.5">
            {ariaLabel}
          </p>
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => onClick(e, item.id)}
                    className={cn(
                      "group flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] outline-none transition-colors",
                      "focus-visible:ring-2 focus-visible:ring-brand-pink/40",
                      isActive
                        ? "text-white bg-white/10 border border-white/10"
                        : "text-white/55 hover:text-white hover:bg-white/5"
                    )}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors",
                        isActive ? "bg-brand-pink" : "bg-white/20 group-hover:bg-white/35"
                      )}
                      aria-hidden
                    />
                    <span className="leading-snug">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}

