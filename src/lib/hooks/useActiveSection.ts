"use client";

import { useEffect, useMemo, useState } from "react";

type UseActiveSectionOptions = {
  /**
   * When the observed section's top crosses this threshold, it becomes active.
   * Negative top margin makes sections become active a bit earlier while scrolling down.
   */
  rootMargin?: string;
  threshold?: number | number[];
};

export function useActiveSection(sectionIds: string[], options: UseActiveSectionOptions = {}) {
  const { rootMargin = "-20% 0px -70% 0px", threshold = [0, 1] } = options;
  const ids = useMemo(() => sectionIds.filter(Boolean), [sectionIds]);
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    if (ids.length === 0) return;

    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (els.length === 0) return;

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (!id) continue;
          visibility.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = activeId;
        let bestScore = -1;

        for (const el of els) {
          const id = el.id;
          const score = visibility.get(id) ?? 0;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }

        if (bestId && bestId !== activeId) setActiveId(bestId);
      },
      { rootMargin, threshold }
    );

    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join("|"), rootMargin, JSON.stringify(threshold)]);

  return activeId;
}

