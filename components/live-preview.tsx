"use client";

import { useState } from "react";
import { RotateCw, ExternalLink } from "lucide-react";

/** Embeds a design's live demo in an isolated iframe so its styles/JS can't leak. */
export function LivePreview({ slug }: { slug: string }) {
  const [nonce, setNonce] = useState(0);
  const src = `/preview/${slug}`;
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
      <div className="flex items-center justify-between border-b border-black/10 bg-foreground/[0.02] px-3 py-2 dark:border-white/10">
        <span className="text-xs font-medium text-foreground/50">Live preview</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setNonce((n) => n + 1)}
            title="Replay"
            className="rounded-md p-1.5 text-foreground/50 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            title="Open in new tab"
            className="rounded-md p-1.5 text-foreground/50 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      <iframe
        key={nonce}
        src={src}
        title="Live preview"
        className="h-[460px] w-full bg-white sm:h-[560px]"
        loading="lazy"
      />
    </div>
  );
}
