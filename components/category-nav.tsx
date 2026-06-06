"use client";

import { useEffect, useState } from "react";

type Item = { slug: string; title: string; count: number };

/**
 * Sticky in-page category nav for a pillar page. Renders a horizontally
 * scrollable row of anchor pills (one per category) with scroll-spy
 * highlighting, so long pillars stay navigable. Anchors target `#cat-<slug>`
 * sections rendered by the pillar page.
 */
export function CategoryNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.slug ?? "");

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(`cat-${i.slug}`))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id.replace("cat-", ""));
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [items]);

  return (
    <div className="sticky top-0 z-20 -mx-4 mb-8 border-b border-black/5 bg-background/80 px-4 py-2.5 backdrop-blur-md dark:border-white/10">
      <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((i) => (
          <a
            key={i.slug}
            href={`#cat-${i.slug}`}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              active === i.slug
                ? "bg-foreground text-background"
                : "bg-foreground/5 text-foreground/60 hover:bg-foreground/10 hover:text-foreground"
            }`}
          >
            {i.title}
            <span className={`ml-1.5 ${active === i.slug ? "text-background/60" : "text-foreground/35"}`}>
              {i.count}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
