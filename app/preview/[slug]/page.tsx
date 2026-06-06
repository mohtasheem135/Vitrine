import { notFound } from "next/navigation";
import { getAllDesigns, getDesign } from "@/lib/content";
import { PreviewClient } from "./preview-client";

/** Pre-render preview routes for every design that declares a `preview` id. */
export function generateStaticParams() {
  return getAllDesigns()
    .filter((d) => d.preview)
    .map((d) => ({ slug: d.slug }));
}

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const design = getDesign(slug);
  if (!design?.preview) notFound();
  return <PreviewClient id={design.preview} />;
}
