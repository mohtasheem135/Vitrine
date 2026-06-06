import Link from "next/link";
import { Play } from "lucide-react";
import { pillarAccent } from "@/lib/theme";
import { thumbs } from "@/registry/thumbs";
import type { DesignCard as DesignCardData } from "@/lib/content";

export function DesignCard({ design }: { design: DesignCardData }) {
  const accent = pillarAccent(design.pillar);
  const Thumb = thumbs[design.slug];

  return (
    <Link
      href={`/design/${design.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-background transition-all hover:-translate-y-0.5 hover:border-black/20 hover:shadow-xl dark:border-white/10 dark:hover:border-white/25"
    >
      <div className="relative h-44 overflow-hidden border-b border-black/5 dark:border-white/10">
        {Thumb ? (
          <Thumb />
        ) : (
          <div className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${accent.gradient}`}>
            <span className="px-4 text-center text-base font-semibold text-white/90">{design.title}</span>
          </div>
        )}
        {design.preview ? (
          <span className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-[10px] font-medium text-white backdrop-blur">
            <Play className="h-3 w-3" /> Live
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold tracking-tight">{design.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-foreground/55">{design.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {design.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-foreground/5 px-2 py-0.5 text-[11px] text-foreground/55">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
