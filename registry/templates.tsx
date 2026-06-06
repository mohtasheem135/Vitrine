import type { ReactNode, CSSProperties } from "react";

/**
 * PAGE-TEMPLATE SCENES — schematic full-page wireframes for the Page Templates
 * pillar. Each renders the page's section stack (header, hero, grids, sidebars,
 * tables…) as neutral boxes with the key element accented, framed inside a small
 * browser window (traffic-light dots + a `vitrine.app/<slug>` URL pill) so it
 * reads as a real page rather than a cropped thumbnail.
 *
 * Authored in `em`; `TemplateScene` sets a container-query font-size so a single
 * render fills both the card thumbnail and the larger live preview. Pure JSX.
 *
 * Add a template: add a spec keyed by slug ({ kind, big? }) + an MDX entry whose
 * `preview` equals that slug.
 */

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");
const BOX = "rounded-[0.25em] bg-slate-200 dark:bg-white/10";
const SOFT = "rounded-[0.25em] bg-slate-100 dark:bg-white/[0.06]";
const ACC = "rounded-[0.25em] bg-emerald-500";
const PILL = "rounded-full bg-slate-300 dark:bg-white/20";

const B = ({ className = "", style, acc, soft }: { className?: string; style?: CSSProperties; acc?: boolean; soft?: boolean }) => (
  <div className={cx(acc ? ACC : soft ? SOFT : BOX, className)} style={style} />
);

const Nav = ({ cta = true }: { cta?: boolean }) => (
  <div className="flex shrink-0 items-center justify-between" style={{ height: "1.7em" }}>
    <B acc style={{ width: "2.6em", height: "0.8em" }} />
    <div className="flex items-center" style={{ gap: "0.6em" }}>
      {[0, 1, 2].map((i) => <div key={i} className={PILL} style={{ width: "1.8em", height: "0.4em" }} />)}
      {cta && <B acc style={{ width: "2.4em", height: "1em", borderRadius: "0.5em" }} />}
    </div>
  </div>
);

const Foot = () => (
  <div className="mt-auto flex shrink-0 items-start justify-between" style={{ paddingTop: "0.6em" }}>
    <B style={{ width: "2.4em", height: "0.7em" }} />
    {[0, 1, 2].map((c) => (
      <div key={c} className="flex flex-col" style={{ gap: "0.3em" }}>
        {[0, 1, 2].map((i) => <div key={i} className={PILL} style={{ width: "2.2em", height: "0.3em" }} />)}
      </div>
    ))}
  </div>
);

const SideNav = ({ w = "3em" }: { w?: string }) => (
  <div className="flex shrink-0 flex-col bg-slate-100 p-[0.4em] dark:bg-white/5" style={{ width: w, gap: "0.35em" }}>
    <B acc style={{ height: "0.7em", width: "70%" }} />
    {[0, 1, 2, 3, 4].map((i) => <div key={i} className={i === 1 ? ACC : PILL} style={{ height: "0.4em", width: i === 1 ? "90%" : "70%" }} />)}
  </div>
);

const Lines = ({ widths = [100, 90, 80] }: { widths?: number[] }) => (
  <div className="flex flex-col" style={{ gap: "0.3em" }}>
    {widths.map((w, i) => <div key={i} className={PILL} style={{ width: `${w}%`, height: "0.35em" }} />)}
  </div>
);

const Cards = ({ cols = 3, rows = 1, h = "2.6em", accFirst = false }: { cols?: number; rows?: number; h?: string; accFirst?: boolean }) => (
  <div className="grid shrink-0" style={{ gridTemplateColumns: `repeat(${cols},1fr)`, gap: "0.5em" }}>
    {Array.from({ length: cols * rows }).map((_, i) => <B key={i} acc={accFirst && i === 0} style={{ height: h }} />)}
  </div>
);

const P = ({ children, pad = "0.7em", gap = "0.6em" }: { children: ReactNode; pad?: string; gap?: string }) => (
  <div className="absolute inset-0 flex flex-col" style={{ padding: pad, gap }}>{children}</div>
);

type Kind =
  | "landing" | "landingCentered" | "pricing" | "comingSoon" | "linkbio"
  | "authCentered" | "authSplit" | "wizard"
  | "dashboard" | "admin" | "kanban" | "inbox" | "chat" | "calendar" | "table" | "feed"
  | "productList" | "productDetail" | "cart" | "checkout" | "success"
  | "blogIndex" | "article" | "docs" | "gallery" | "portfolio"
  | "settings" | "profile" | "contact" | "error" | "emptyState";

function Body({ kind, big }: { kind: Kind; big?: string }) {
  switch (kind) {
    case "landing":
      return (
        <P>
          <Nav />
          <div className="flex shrink-0 items-center" style={{ gap: "0.8em", marginTop: "0.2em" }}>
            <div className="flex flex-1 flex-col" style={{ gap: "0.4em" }}>
              <B style={{ width: "70%", height: "0.9em" }} />
              <B style={{ width: "90%", height: "0.9em" }} />
              <div className={PILL} style={{ width: "80%", height: "0.35em" }} />
              <div className="flex" style={{ gap: "0.4em", marginTop: "0.2em" }}>
                <B acc style={{ width: "2.6em", height: "1em", borderRadius: "0.5em" }} />
                <B style={{ width: "2.6em", height: "1em", borderRadius: "0.5em" }} />
              </div>
            </div>
            <B soft style={{ width: "45%", height: "5em" }} />
          </div>
          <div className="flex shrink-0 justify-center" style={{ gap: "0.8em" }}>
            {[0, 1, 2, 3].map((i) => <div key={i} className={PILL} style={{ width: "1.8em", height: "0.4em" }} />)}
          </div>
          <Cards cols={3} accFirst />
          <Foot />
        </P>
      );
    case "landingCentered":
      return (
        <P>
          <Nav />
          <div className="flex flex-1 flex-col items-center justify-center text-center" style={{ gap: "0.45em" }}>
            <B acc style={{ width: "3em", height: "0.5em", borderRadius: "0.5em" }} />
            <B style={{ width: "60%", height: "0.9em" }} />
            <B style={{ width: "45%", height: "0.9em" }} />
            <div className={PILL} style={{ width: "50%", height: "0.35em" }} />
            <div className="flex" style={{ gap: "0.4em" }}>
              <B acc style={{ width: "2.8em", height: "1em", borderRadius: "0.5em" }} />
              <B style={{ width: "2.8em", height: "1em", borderRadius: "0.5em" }} />
            </div>
            <B soft style={{ width: "72%", height: "3em", marginTop: "0.3em" }} />
          </div>
        </P>
      );
    case "pricing":
      return (
        <P>
          <Nav />
          <div className="flex shrink-0 flex-col items-center" style={{ gap: "0.3em" }}>
            <B style={{ width: "40%", height: "0.7em" }} />
            <div className={PILL} style={{ width: "55%", height: "0.3em" }} />
          </div>
          <div className="grid flex-1" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "0.6em" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} className={cx("flex flex-col rounded-[0.3em] p-[0.5em]", i === 1 ? "bg-emerald-500/10 ring-1 ring-emerald-500" : "ring-1 ring-slate-200 dark:ring-white/10")} style={{ gap: "0.35em" }}>
                <div className={PILL} style={{ width: "50%", height: "0.3em" }} />
                <B acc={i === 1} style={{ width: "60%", height: "0.8em" }} />
                {[0, 1, 2, 3].map((j) => <div key={j} className={PILL} style={{ width: "85%", height: "0.25em" }} />)}
                <B acc={i === 1} style={{ width: "100%", height: "0.8em", borderRadius: "0.4em", marginTop: "auto" }} />
              </div>
            ))}
          </div>
        </P>
      );
    case "comingSoon":
      return (
        <P>
          <div className="flex flex-1 flex-col items-center justify-center text-center" style={{ gap: "0.55em" }}>
            <B acc style={{ width: "3.5em", height: "0.6em", borderRadius: "0.5em" }} />
            <B style={{ width: "55%", height: "1em" }} />
            <div className={PILL} style={{ width: "45%", height: "0.35em" }} />
            <div className="flex" style={{ gap: "0.3em", marginTop: "0.2em" }}>
              <B soft style={{ width: "6em", height: "1em", borderRadius: "0.5em" }} />
              <B acc style={{ width: "2.4em", height: "1em", borderRadius: "0.5em" }} />
            </div>
          </div>
        </P>
      );
    case "linkbio":
      return (
        <P>
          <div className="flex flex-1 flex-col items-center" style={{ gap: "0.5em", paddingTop: "0.6em" }}>
            <div className={cx(ACC, "rounded-full")} style={{ width: "2.4em", height: "2.4em" }} />
            <B style={{ width: "30%", height: "0.5em" }} />
            <div className={PILL} style={{ width: "45%", height: "0.3em" }} />
            {[0, 1, 2, 3].map((i) => <B key={i} acc={i === 0} soft={i !== 0} style={{ width: "70%", height: "1em", borderRadius: "0.6em" }} />)}
          </div>
        </P>
      );
    case "authCentered":
      return (
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col rounded-[0.4em] bg-white p-[0.7em] shadow-lg ring-1 ring-black/5 dark:bg-slate-900 dark:ring-white/10" style={{ width: "56%", gap: "0.4em" }}>
            <B style={{ width: "50%", height: "0.7em" }} />
            <div className={PILL} style={{ width: "70%", height: "0.3em" }} />
            <B soft style={{ width: "100%", height: "0.9em", marginTop: "0.2em" }} />
            <B soft style={{ width: "100%", height: "0.9em" }} />
            <B acc style={{ width: "100%", height: "1em", borderRadius: "0.4em", marginTop: "0.2em" }} />
            <div className="flex items-center" style={{ gap: "0.3em" }}>
              <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
              <div className={PILL} style={{ width: "1em", height: "0.25em" }} />
              <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>
            <B style={{ width: "100%", height: "1em", borderRadius: "0.4em" }} />
          </div>
        </div>
      );
    case "authSplit":
      return (
        <div className="absolute inset-0 flex">
          <div className="flex flex-1 flex-col justify-center p-[0.8em]" style={{ gap: "0.4em" }}>
            <B style={{ width: "45%", height: "0.6em" }} />
            <div className={PILL} style={{ width: "70%", height: "0.3em" }} />
            <B soft style={{ width: "90%", height: "0.9em", marginTop: "0.2em" }} />
            <B soft style={{ width: "90%", height: "0.9em" }} />
            <B acc style={{ width: "90%", height: "1em", borderRadius: "0.4em" }} />
          </div>
          <div className="flex-1 bg-emerald-500/15">
            <div className="grid h-full place-items-center"><B acc style={{ width: "42%", height: "42%" }} /></div>
          </div>
        </div>
      );
    case "wizard":
      return (
        <P>
          <div className="flex shrink-0 items-center justify-center" style={{ gap: "0.5em" }}>
            {[0, 1, 2, 3].map((i) => <div key={i} className={i <= 1 ? ACC : PILL} style={{ width: "0.9em", height: "0.9em", borderRadius: "999px" }} />)}
          </div>
          <div className="mx-auto flex w-[72%] flex-1 flex-col rounded-[0.3em] p-[0.6em] ring-1 ring-slate-200 dark:ring-white/10" style={{ gap: "0.4em" }}>
            <B style={{ width: "50%", height: "0.6em" }} />
            <B soft style={{ height: "0.9em" }} />
            <B soft style={{ height: "0.9em" }} />
            <div className="mt-auto flex justify-between">
              <B style={{ width: "2em", height: "0.9em", borderRadius: "0.4em" }} />
              <B acc style={{ width: "2.4em", height: "0.9em", borderRadius: "0.4em" }} />
            </div>
          </div>
        </P>
      );
    case "dashboard":
      return (
        <div className="absolute inset-0 flex">
          <SideNav w="3em" />
          <div className="flex flex-1 flex-col p-[0.5em]" style={{ gap: "0.5em" }}>
            <div className="flex items-center justify-between">
              <B style={{ width: "3em", height: "0.6em" }} />
              <div className={cx(PILL, "rounded-full")} style={{ width: "0.8em", height: "0.8em" }} />
            </div>
            <div className="grid" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "0.4em" }}>
              {[0, 1, 2, 3].map((i) => <B key={i} acc={i === 0} style={{ height: "1.6em" }} />)}
            </div>
            <div className="grid flex-1" style={{ gridTemplateColumns: "2fr 1fr", gap: "0.4em" }}>
              <B soft /><B soft />
            </div>
          </div>
        </div>
      );
    case "admin":
      return (
        <div className="absolute inset-0 flex">
          <SideNav w="3em" />
          <div className="flex flex-1 flex-col p-[0.5em]" style={{ gap: "0.4em" }}>
            <div className="flex items-center justify-between">
              <B style={{ width: "3em", height: "0.6em" }} />
              <B acc style={{ width: "2em", height: "0.8em", borderRadius: "0.4em" }} />
            </div>
            <div className="flex flex-1 flex-col rounded-[0.3em] p-[0.4em] ring-1 ring-slate-200 dark:ring-white/10" style={{ gap: "0.3em" }}>
              <div className="flex" style={{ gap: "0.4em" }}>{[3, 2, 2, 1.5].map((f, i) => <div key={i} className={PILL} style={{ flex: f, height: "0.35em" }} />)}</div>
              {Array.from({ length: 6 }).map((_, r) => (
                <div key={r} className="flex items-center" style={{ gap: "0.4em" }}>{[3, 2, 2, 1.5].map((f, i) => <B key={i} style={{ flex: f, height: "0.45em" }} />)}</div>
              ))}
            </div>
          </div>
        </div>
      );
    case "kanban":
      return (
        <div className="absolute inset-0 flex">
          <SideNav w="2.4em" />
          <div className="flex flex-1 flex-col p-[0.5em]" style={{ gap: "0.4em" }}>
            <B style={{ width: "3em", height: "0.6em" }} />
            <div className="grid flex-1" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "0.4em" }}>
              {[3, 2, 4, 1].map((n, c) => (
                <div key={c} className="flex flex-col rounded-[0.3em] bg-slate-100 p-[0.3em] dark:bg-white/5" style={{ gap: "0.3em" }}>
                  <div className={PILL} style={{ width: "60%", height: "0.3em" }} />
                  {Array.from({ length: n }).map((_, i) => <B key={i} acc={c === 0 && i === 0} style={{ height: "1em" }} />)}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case "inbox":
      return (
        <div className="absolute inset-0 flex">
          <SideNav w="2.4em" />
          <div className="flex flex-col p-[0.4em]" style={{ width: "38%", gap: "0.3em", borderRight: "1px solid rgba(127,127,127,.15)" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={cx("flex flex-col rounded-[0.25em] p-[0.3em]", i === 0 && "bg-emerald-500/10")} style={{ gap: "0.2em" }}>
                <div className={i === 0 ? ACC : PILL} style={{ width: "60%", height: "0.3em", borderRadius: "999px" }} />
                <div className={PILL} style={{ width: "90%", height: "0.25em" }} />
              </div>
            ))}
          </div>
          <div className="flex flex-1 flex-col p-[0.5em]" style={{ gap: "0.4em" }}>
            <B style={{ width: "60%", height: "0.6em" }} />
            <Lines widths={[100, 95, 90, 100, 85, 70]} />
          </div>
        </div>
      );
    case "chat":
      return (
        <div className="absolute inset-0 flex">
          <div className="flex flex-col p-[0.4em]" style={{ width: "30%", gap: "0.3em", borderRight: "1px solid rgba(127,127,127,.15)" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center" style={{ gap: "0.3em" }}>
                <div className={cx(i === 0 ? ACC : PILL, "rounded-full")} style={{ width: "0.7em", height: "0.7em" }} />
                <div className={PILL} style={{ flex: 1, height: "0.3em" }} />
              </div>
            ))}
          </div>
          <div className="flex flex-1 flex-col p-[0.5em]" style={{ gap: "0.4em" }}>
            <B style={{ width: "40%", height: "0.5em" }} />
            <div className="flex flex-1 flex-col" style={{ gap: "0.4em" }}>
              <B soft style={{ width: "55%", height: "0.9em", alignSelf: "flex-start" }} />
              <B acc style={{ width: "50%", height: "0.9em", alignSelf: "flex-end" }} />
              <B soft style={{ width: "45%", height: "0.7em", alignSelf: "flex-start" }} />
              <B acc style={{ width: "60%", height: "0.9em", alignSelf: "flex-end" }} />
            </div>
            <B soft style={{ height: "0.9em", borderRadius: "0.5em" }} />
          </div>
        </div>
      );
    case "calendar":
      return (
        <div className="absolute inset-0 flex">
          <SideNav w="2.4em" />
          <div className="flex flex-1 flex-col p-[0.5em]" style={{ gap: "0.4em" }}>
            <div className="flex items-center justify-between">
              <B style={{ width: "3em", height: "0.6em" }} />
              <div className="flex" style={{ gap: "0.3em" }}><B soft style={{ width: "0.8em", height: "0.8em" }} /><B soft style={{ width: "0.8em", height: "0.8em" }} /></div>
            </div>
            <div className="grid flex-1" style={{ gridTemplateColumns: "repeat(7,1fr)", gridAutoRows: "1fr", gap: "0.25em" }}>
              {Array.from({ length: 35 }).map((_, i) => <B key={i} acc={i === 10 || i === 18} soft={!(i === 10 || i === 18)} />)}
            </div>
          </div>
        </div>
      );
    case "table":
      return (
        <P>
          <Nav cta={false} />
          <div className="flex shrink-0 items-center justify-between">
            <B style={{ width: "3em", height: "0.6em" }} />
            <div className="flex" style={{ gap: "0.3em" }}>
              <B soft style={{ width: "3em", height: "0.8em", borderRadius: "0.4em" }} />
              <B acc style={{ width: "1.8em", height: "0.8em", borderRadius: "0.4em" }} />
            </div>
          </div>
          <div className="flex flex-1 flex-col rounded-[0.3em] p-[0.4em] ring-1 ring-slate-200 dark:ring-white/10" style={{ gap: "0.35em" }}>
            <div className="flex" style={{ gap: "0.4em" }}>{[0.6, 3, 2, 2, 1].map((f, i) => <div key={i} className={PILL} style={{ flex: f, height: "0.35em" }} />)}</div>
            {Array.from({ length: 7 }).map((_, r) => (
              <div key={r} className="flex items-center" style={{ gap: "0.4em" }}>
                <div className={cx(PILL, "shrink-0")} style={{ width: "0.5em", height: "0.5em" }} />
                {[3, 2, 2, 1].map((f, i) => <B key={i} style={{ flex: f, height: "0.45em" }} />)}
              </div>
            ))}
          </div>
        </P>
      );
    case "feed":
      return (
        <div className="absolute inset-0 flex" style={{ gap: "0.4em", padding: "0.4em" }}>
          <SideNav w="2.6em" />
          <div className="flex flex-1 flex-col" style={{ gap: "0.4em" }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col rounded-[0.3em] p-[0.4em] ring-1 ring-slate-200 dark:ring-white/10" style={{ gap: "0.3em" }}>
                <div className="flex items-center" style={{ gap: "0.3em" }}>
                  <div className={cx(PILL, "rounded-full")} style={{ width: "0.8em", height: "0.8em" }} />
                  <div className={PILL} style={{ width: "30%", height: "0.3em" }} />
                </div>
                <Lines widths={[100, 90]} />
                <B soft style={{ height: "1.4em" }} />
              </div>
            ))}
          </div>
          <div className="flex flex-col" style={{ width: "3em", gap: "0.3em" }}>{[0, 1, 2].map((i) => <B key={i} soft style={{ height: "1.6em" }} />)}</div>
        </div>
      );
    case "productList":
      return (
        <P>
          <Nav />
          <div className="flex flex-1" style={{ gap: "0.5em" }}>
            <div className="flex flex-col" style={{ width: "3em", gap: "0.3em" }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} className={PILL} style={{ height: "0.35em", width: i % 2 ? "70%" : "90%" }} />)}</div>
            <div className="grid flex-1" style={{ gridTemplateColumns: "repeat(3,1fr)", gridAutoRows: "1fr", gap: "0.4em" }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col" style={{ gap: "0.2em" }}>
                  <B soft style={{ flex: 1 }} />
                  <div className={PILL} style={{ width: "80%", height: "0.25em" }} />
                  <B acc={i === 0} style={{ width: "40%", height: "0.3em" }} />
                </div>
              ))}
            </div>
          </div>
        </P>
      );
    case "productDetail":
      return (
        <P>
          <Nav />
          <div className="flex flex-1" style={{ gap: "0.6em" }}>
            <div className="flex flex-1 flex-col" style={{ gap: "0.3em" }}>
              <B soft style={{ flex: 1 }} />
              <div className="flex" style={{ gap: "0.3em" }}>{[0, 1, 2, 3].map((i) => <B key={i} soft style={{ width: "1.2em", height: "1.2em" }} />)}</div>
            </div>
            <div className="flex flex-1 flex-col" style={{ gap: "0.35em" }}>
              <B style={{ width: "80%", height: "0.7em" }} />
              <B acc style={{ width: "30%", height: "0.6em" }} />
              <Lines widths={[100, 90, 80, 95]} />
              <B acc style={{ width: "100%", height: "1em", borderRadius: "0.4em", marginTop: "auto" }} />
            </div>
          </div>
        </P>
      );
    case "cart":
      return (
        <P>
          <Nav cta={false} />
          <B style={{ width: "3em", height: "0.6em" }} />
          <div className="flex flex-1" style={{ gap: "0.6em" }}>
            <div className="flex flex-1 flex-col" style={{ gap: "0.4em" }}>
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center rounded-[0.3em] p-[0.3em] ring-1 ring-slate-200 dark:ring-white/10" style={{ gap: "0.4em" }}>
                  <B soft style={{ width: "1.4em", height: "1.4em" }} />
                  <div className="flex flex-1 flex-col" style={{ gap: "0.2em" }}>
                    <div className={PILL} style={{ width: "70%", height: "0.3em" }} />
                    <div className={PILL} style={{ width: "40%", height: "0.25em" }} />
                  </div>
                  <B style={{ width: "1.4em", height: "0.4em" }} />
                </div>
              ))}
            </div>
            <div className="flex flex-col rounded-[0.3em] bg-slate-100 p-[0.4em] dark:bg-white/5" style={{ width: "5em", gap: "0.3em" }}>
              <div className={PILL} style={{ width: "60%", height: "0.3em" }} />
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex justify-between">
                  <div className={PILL} style={{ width: "40%", height: "0.25em" }} />
                  <div className={PILL} style={{ width: "25%", height: "0.25em" }} />
                </div>
              ))}
              <B acc style={{ height: "0.9em", borderRadius: "0.4em", marginTop: "auto" }} />
            </div>
          </div>
        </P>
      );
    case "checkout":
      return (
        <P>
          <Nav cta={false} />
          <div className="flex flex-1" style={{ gap: "0.6em" }}>
            <div className="flex flex-1 flex-col" style={{ gap: "0.35em" }}>
              <B style={{ width: "40%", height: "0.5em" }} />
              <B soft style={{ height: "0.8em" }} />
              <B soft style={{ height: "0.8em" }} />
              <div className="flex" style={{ gap: "0.3em" }}><B soft style={{ flex: 1, height: "0.8em" }} /><B soft style={{ flex: 1, height: "0.8em" }} /></div>
              <B style={{ width: "40%", height: "0.5em", marginTop: "0.2em" }} />
              <B soft style={{ height: "0.8em" }} />
              <B acc style={{ height: "1em", borderRadius: "0.4em", marginTop: "auto" }} />
            </div>
            <div className="flex flex-col rounded-[0.3em] bg-slate-100 p-[0.4em] dark:bg-white/5" style={{ width: "4.5em", gap: "0.3em" }}>
              {[0, 1].map((i) => (
                <div key={i} className="flex items-center" style={{ gap: "0.3em" }}>
                  <B soft style={{ width: "1em", height: "1em" }} />
                  <div className={PILL} style={{ flex: 1, height: "0.3em" }} />
                </div>
              ))}
              <div className="mt-auto flex justify-between">
                <div className={PILL} style={{ width: "40%", height: "0.3em" }} />
                <div className={ACC} style={{ width: "25%", height: "0.3em" }} />
              </div>
            </div>
          </div>
        </P>
      );
    case "success":
      return (
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center text-center" style={{ gap: "0.5em" }}>
            <div className="grid place-items-center rounded-full bg-emerald-500 font-bold text-white" style={{ width: "2.4em", height: "2.4em", fontSize: "1em" }}>✓</div>
            <B style={{ width: "8em", height: "0.7em" }} />
            <div className={PILL} style={{ width: "6em", height: "0.35em" }} />
            <B acc style={{ width: "4em", height: "1em", borderRadius: "0.5em", marginTop: "0.2em" }} />
          </div>
        </div>
      );
    case "blogIndex":
      return (
        <P>
          <Nav />
          <B soft style={{ height: "2.4em" }} />
          <div className="grid flex-1" style={{ gridTemplateColumns: "repeat(3,1fr)", gridAutoRows: "1fr", gap: "0.5em" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex flex-col" style={{ gap: "0.2em" }}>
                <B soft style={{ flex: 1 }} />
                <div className={PILL} style={{ width: "80%", height: "0.3em" }} />
                <div className={PILL} style={{ width: "50%", height: "0.25em" }} />
              </div>
            ))}
          </div>
        </P>
      );
    case "article":
      return (
        <P>
          <Nav />
          <div className="mx-auto flex w-[68%] flex-1 flex-col" style={{ gap: "0.4em" }}>
            <B style={{ width: "90%", height: "0.9em" }} />
            <B style={{ width: "60%", height: "0.9em" }} />
            <div className="flex items-center" style={{ gap: "0.3em" }}>
              <div className={cx(PILL, "rounded-full")} style={{ width: "0.8em", height: "0.8em" }} />
              <div className={PILL} style={{ width: "3em", height: "0.3em" }} />
            </div>
            <B soft style={{ height: "2.2em" }} />
            <Lines widths={[100, 95, 98, 90, 100, 85]} />
          </div>
        </P>
      );
    case "docs":
      return (
        <div className="absolute inset-0 flex flex-col">
          <div className="flex shrink-0 items-center justify-between p-[0.4em]" style={{ borderBottom: "1px solid rgba(127,127,127,.15)" }}>
            <B acc style={{ width: "2.4em", height: "0.6em" }} />
            <div className={PILL} style={{ width: "4em", height: "0.5em" }} />
          </div>
          <div className="flex flex-1">
            <div className="flex flex-col p-[0.4em]" style={{ width: "3em", gap: "0.3em" }}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className={i === 1 ? ACC : PILL} style={{ height: "0.3em", width: i === 1 ? "90%" : "70%" }} />)}</div>
            <div className="flex flex-1 flex-col p-[0.5em]" style={{ gap: "0.35em" }}>
              <B style={{ width: "50%", height: "0.7em" }} />
              <Lines widths={[100, 95, 90]} />
              <B soft style={{ height: "1.4em" }} />
              <Lines widths={[100, 90, 85]} />
            </div>
            <div className="flex flex-col p-[0.4em]" style={{ width: "2.4em", gap: "0.25em" }}>{[0, 1, 2].map((i) => <div key={i} className={PILL} style={{ height: "0.25em", width: "80%" }} />)}</div>
          </div>
        </div>
      );
    case "gallery":
      return (
        <P>
          <Nav cta={false} />
          <div className="flex flex-1" style={{ gap: "0.4em" }}>
            {[[3, 2, 2.6], [2, 3.2, 2], [2.6, 2, 3], [2, 2.6, 2.2]].map((col, c) => (
              <div key={c} className="flex flex-1 flex-col" style={{ gap: "0.4em" }}>{col.map((h, i) => <B key={i} soft acc={c === 0 && i === 0} style={{ height: `${h}em` }} />)}</div>
            ))}
          </div>
        </P>
      );
    case "portfolio":
      return (
        <P>
          <Nav />
          <div className="flex shrink-0 flex-col items-center text-center" style={{ gap: "0.3em" }}>
            <B style={{ width: "55%", height: "1em" }} />
            <div className={PILL} style={{ width: "40%", height: "0.35em" }} />
          </div>
          <div className="grid flex-1" style={{ gridTemplateColumns: "repeat(2,1fr)", gridAutoRows: "1fr", gap: "0.5em" }}>
            {[0, 1, 2, 3].map((i) => <B key={i} soft acc={i === 0} />)}
          </div>
        </P>
      );
    case "settings":
      return (
        <div className="absolute inset-0 flex">
          <SideNav w="3em" />
          <div className="flex flex-1 flex-col p-[0.6em]" style={{ gap: "0.4em" }}>
            <B style={{ width: "3em", height: "0.6em" }} />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between rounded-[0.3em] p-[0.4em] ring-1 ring-slate-200 dark:ring-white/10">
                <div className="flex flex-col" style={{ gap: "0.2em" }}>
                  <div className={PILL} style={{ width: "4em", height: "0.3em" }} />
                  <div className={PILL} style={{ width: "6em", height: "0.25em" }} />
                </div>
                <B acc={i === 0} soft={i !== 0} style={{ width: "1.6em", height: "0.8em", borderRadius: "999px" }} />
              </div>
            ))}
          </div>
        </div>
      );
    case "profile":
      return (
        <div className="absolute inset-0 flex flex-col">
          <B soft style={{ height: "2.6em", borderRadius: 0 }} />
          <div className="relative flex flex-col px-[0.7em]" style={{ gap: "0.4em" }}>
            <div className={cx(ACC, "rounded-full ring-2 ring-white dark:ring-slate-950")} style={{ width: "2em", height: "2em", marginTop: "-1em" }} />
            <B style={{ width: "30%", height: "0.5em" }} />
            <div className={PILL} style={{ width: "45%", height: "0.3em" }} />
            <div className="flex" style={{ gap: "0.5em", marginTop: "0.1em" }}>{[0, 1, 2].map((i) => <div key={i} className={i === 0 ? ACC : PILL} style={{ width: "2em", height: "0.35em" }} />)}</div>
            <div className="grid" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "0.4em", marginTop: "0.1em" }}>{[0, 1, 2].map((i) => <B key={i} soft style={{ height: "1.6em" }} />)}</div>
          </div>
        </div>
      );
    case "contact":
      return (
        <P>
          <Nav />
          <div className="flex flex-1" style={{ gap: "0.6em" }}>
            <div className="flex flex-1 flex-col" style={{ gap: "0.35em" }}>
              <B style={{ width: "50%", height: "0.6em" }} />
              <Lines widths={[90, 80]} />
              <B soft style={{ height: "0.8em" }} />
              <B soft style={{ height: "0.8em" }} />
              <B soft style={{ flex: 1 }} />
              <B acc style={{ height: "1em", borderRadius: "0.4em" }} />
            </div>
            <B soft style={{ flex: 1 }} />
          </div>
        </P>
      );
    case "error":
      return (
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center text-center" style={{ gap: "0.4em" }}>
            <div className="font-extrabold text-emerald-500" style={{ fontSize: "2.6em", lineHeight: 1 }}>{big ?? "404"}</div>
            <B style={{ width: "8em", height: "0.6em" }} />
            <div className={PILL} style={{ width: "6em", height: "0.3em" }} />
            <B acc style={{ width: "3.5em", height: "0.9em", borderRadius: "0.5em", marginTop: "0.2em" }} />
          </div>
        </div>
      );
    case "emptyState":
      return (
        <P>
          <Nav cta={false} />
          <div className="flex flex-1 flex-col items-center justify-center text-center" style={{ gap: "0.4em" }}>
            <B soft style={{ width: "2.4em", height: "2.4em", borderRadius: "0.6em" }} />
            <B style={{ width: "6em", height: "0.5em" }} />
            <div className={PILL} style={{ width: "8em", height: "0.3em" }} />
            <B acc style={{ width: "3em", height: "0.9em", borderRadius: "0.5em", marginTop: "0.2em" }} />
          </div>
        </P>
      );
    default:
      return null;
  }
}

function Frame({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-900"
      style={{ backgroundImage: "radial-gradient(circle, rgba(127,127,127,0.16) 1px, transparent 1px)", backgroundSize: "1.1em 1.1em" }}
    >
      <div className="flex flex-col overflow-hidden rounded-[0.6em] bg-white shadow-xl ring-1 ring-black/10 dark:bg-slate-950 dark:ring-white/10" style={{ width: "93%", height: "88%" }}>
        <div className="flex shrink-0 items-center bg-slate-100 dark:bg-white/5" style={{ gap: "0.3em", height: "1.5em", padding: "0 0.55em" }}>
          <span className="rounded-full bg-red-400" style={{ width: "0.42em", height: "0.42em" }} />
          <span className="rounded-full bg-amber-400" style={{ width: "0.42em", height: "0.42em" }} />
          <span className="rounded-full bg-green-400" style={{ width: "0.42em", height: "0.42em" }} />
          <div className="ml-[0.5em] flex items-center overflow-hidden whitespace-nowrap rounded-full bg-white px-[0.5em] text-slate-400 dark:bg-white/10 dark:text-slate-500" style={{ height: "0.85em", maxWidth: "66%", fontSize: "0.5em" }}>
            vitrine.app/{slug}
          </div>
        </div>
        <div className="relative flex-1 overflow-hidden bg-white dark:bg-slate-950">{children}</div>
      </div>
    </div>
  );
}

type Spec = { kind: Kind; big?: string };
const D = (kind: Kind, big?: string): Spec => ({ kind, big });

const TEMPLATE_SPECS: Record<string, Spec> = {
  // legacy slugs (existing entries)
  "saas-landing-hero": D("landing"),
  "auth-card": D("authCentered"),
  // marketing & landing
  "saas-landing": D("landing"),
  "product-landing": D("landing"),
  "mobile-app-landing": D("landingCentered"),
  "startup-launch": D("landingCentered"),
  "agency-landing": D("landing"),
  "event-conference": D("landing"),
  "webinar-landing": D("landingCentered"),
  // pricing & conversion
  "pricing-page": D("pricing"),
  "plan-comparison": D("pricing"),
  "waitlist": D("comingSoon"),
  "coming-soon": D("comingSoon"),
  "link-in-bio": D("linkbio"),
  // auth & onboarding
  "login": D("authCentered"),
  "signup": D("authCentered"),
  "forgot-password": D("authCentered"),
  "reset-password": D("authCentered"),
  "otp-verification": D("authCentered"),
  "two-factor": D("authCentered"),
  "split-auth": D("authSplit"),
  "onboarding-wizard": D("wizard"),
  "welcome-screen": D("comingSoon"),
  // app & dashboard
  "analytics-dashboard": D("dashboard"),
  "admin-panel": D("admin"),
  "crm-dashboard": D("dashboard"),
  "kanban-board": D("kanban"),
  "inbox-mail": D("inbox"),
  "chat-messaging": D("chat"),
  "calendar-scheduler": D("calendar"),
  "data-table-view": D("table"),
  "file-manager": D("admin"),
  "social-feed": D("feed"),
  // e-commerce
  "storefront-home": D("productList"),
  "product-listing": D("productList"),
  "product-detail": D("productDetail"),
  "shopping-cart": D("cart"),
  "checkout": D("checkout"),
  "order-confirmation": D("success"),
  "order-tracking": D("table"),
  "wishlist": D("productList"),
  // content & editorial
  "blog-index": D("blogIndex"),
  "blog-article": D("article"),
  "documentation": D("docs"),
  "changelog": D("article"),
  "help-center": D("docs"),
  "news-magazine": D("blogIndex"),
  "search-results": D("table"),
  // portfolio & personal
  "portfolio-home": D("portfolio"),
  "case-study": D("article"),
  "about-page": D("article"),
  "resume-cv": D("article"),
  "photo-gallery": D("gallery"),
  // account & settings
  "settings": D("settings"),
  "user-profile": D("profile"),
  "billing": D("settings"),
  "notification-preferences": D("settings"),
  "team-members": D("table"),
  "api-keys": D("settings"),
  // company & trust
  "about-company": D("article"),
  "contact-page": D("contact"),
  "careers": D("blogIndex"),
  "team-page": D("gallery"),
  "legal-page": D("article"),
  // system & utility
  "error-404": D("error", "404"),
  "error-500": D("error", "500"),
  "maintenance": D("comingSoon"),
  "access-denied": D("error", "403"),
  "offline": D("error", "⚠"),
  "thank-you": D("success"),
  "empty-state": D("emptyState"),
};

const TEMPLATE_SLUGS = Object.keys(TEMPLATE_SPECS);

function TemplateScene({ slug }: { slug: string }) {
  const s = TEMPLATE_SPECS[slug];
  if (!s) return null;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "inline-size" }}>
      <div className="absolute inset-0" style={{ fontSize: "clamp(5px, 2.4cqw, 15px)" }}>
        <Frame slug={slug}><Body kind={s.kind} big={s.big} /></Frame>
      </div>
    </div>
  );
}

export const templateThumbs: Record<string, React.ComponentType> = Object.fromEntries(
  TEMPLATE_SLUGS.map((slug) => [slug, () => <TemplateScene slug={slug} />])
);

export const templatePreviews: Record<string, React.ComponentType> = Object.fromEntries(
  TEMPLATE_SLUGS.map((slug) => [
    slug,
    () => (
      <div className="flex min-h-dvh w-full items-center justify-center bg-slate-100 p-6 dark:bg-slate-900">
        <div className="relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-xl shadow-2xl ring-1 ring-black/10 dark:ring-white/10">
          <TemplateScene slug={slug} />
        </div>
      </div>
    ),
  ])
);

export { TEMPLATE_SLUGS };
