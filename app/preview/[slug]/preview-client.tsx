"use client";

import { previews } from "@/registry/previews";

export function PreviewClient({ id }: { id: string }) {
  const Comp = previews[id];
  if (!Comp) {
    return (
      <div className="grid min-h-dvh place-items-center bg-slate-50 text-sm text-slate-400">
        No preview registered for &ldquo;{id}&rdquo;.
      </div>
    );
  }
  return <Comp />;
}
