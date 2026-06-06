import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import type { ComponentProps, ReactElement } from "react";

const components = {
  h2: (p: ComponentProps<"h2">) => (
    <h2 className="mt-10 mb-3 text-xl font-semibold tracking-tight" {...p} />
  ),
  h3: (p: ComponentProps<"h3">) => (
    <h3 className="mt-8 mb-2 text-lg font-semibold" {...p} />
  ),
  p: (p: ComponentProps<"p">) => (
    <p className="my-4 leading-relaxed text-foreground/75" {...p} />
  ),
  ul: (p: ComponentProps<"ul">) => (
    <ul className="my-4 list-disc space-y-1.5 pl-5 text-foreground/75" {...p} />
  ),
  ol: (p: ComponentProps<"ol">) => (
    <ol className="my-4 list-decimal space-y-1.5 pl-5 text-foreground/75" {...p} />
  ),
  a: (p: ComponentProps<"a">) => (
    <a className="font-medium text-indigo-500 underline-offset-2 hover:underline" {...p} />
  ),
  strong: (p: ComponentProps<"strong">) => (
    <strong className="font-semibold text-foreground" {...p} />
  ),
  // Inline code only — fenced blocks are styled by rehype-pretty-code (see globals.css).
  code: (p: ComponentProps<"code">) =>
    typeof p.children === "string" ? (
      <code
        className="rounded bg-foreground/[0.07] px-1.5 py-0.5 font-mono text-[0.85em]"
        {...p}
      />
    ) : (
      <code {...p} />
    ),
};

const options = {
  mdxOptions: {
    rehypePlugins: [
      [rehypePrettyCode, { theme: "github-dark", keepBackground: true }],
    ],
  },
};

/** Compile an MDX/markdown body string to a styled React element (server-side). */
export async function renderMdx(source: string): Promise<ReactElement> {
  const { content } = await compileMDX({
    source,
    components,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    options: options as any,
  });
  return <div className="text-[15px]">{content}</div>;
}
