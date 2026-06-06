"use client";

import { useEffect, useState } from "react";

/** Sticky scroll-spy table of contents for the long Guide page (lg+ only). */
export function GuideToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block">
      <nav className="sticky top-20">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/45">On this page</div>
        <ul className="space-y-1 border-l border-black/10 dark:border-white/10">
          {items.map((it) => {
            const on = active === it.id;
            return (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  className={`-ml-px block border-l-2 py-1 pl-3 text-sm transition-colors ${
                    on
                      ? "border-indigo-500 font-medium text-foreground"
                      : "border-transparent text-foreground/55 hover:text-foreground"
                  }`}
                >
                  {it.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
