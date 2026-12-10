import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/Reveal";
import { SheetHeading } from "@/components/SheetHeading";
import { QueueSim, TicketSim } from "@/components/Simulators";
import { getSite } from "@/content/i18n";
import type { Project, Site } from "@/content/site";
import type { ReactNode } from "react";

const body = "text-[15px] leading-relaxed text-muted md:text-base max-w-[65ch]";

// Repo-name titles (title === slug) are not translated.
const noTranslate = (p: Project) => (p.title === p.slug ? "no" : undefined);

function Stack({ p, ui, className = "" }: { p: Project; ui: Site["ui"]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label={ui.stackListLabel}>
      {p.stack.map((s) => (
        <li key={s} translate="no" className="border border-line bg-bg px-2 py-0.5 font-mono text-xs text-text">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Details({ p, className = "" }: { p: Project; className?: string }) {
  if (!p.details?.length) return null;
  return (
    <ul className={`flex list-disc flex-col gap-1.5 pl-4 marker:text-ink ${className}`}>
      {p.details.map((d) => (
        <li key={d}>{d}</li>
      ))}
    </ul>
  );
}

const linkClass =
  "group -my-2 inline-flex w-fit items-center gap-1.5 py-2 font-mono text-sm text-ink transition-colors duration-300 ease-fluid hover:text-[#132a7a]";

function RepoLink({ p, ui, className = "" }: { p: Project; ui: Site["ui"]; className?: string }) {
  if (!p.repo) return null;
  return (
    <div className={`flex flex-wrap gap-x-6 ${className}`}>
      <a
        href={p.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ui.viewCodeOf.replace("{title}", p.title)}
        className={linkClass}
      >
        <span className="link-draw">{ui.viewCode}</span>
        <ArrowUpRight size={14} aria-hidden />
      </a>
      {p.links?.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <span className="link-draw">{l.label}</span>
          <ArrowUpRight size={14} aria-hidden />
        </a>
      ))}
    </div>
  );
}

const two = (n: number) => String(n).padStart(2, "0");

// Simulators are tied to repo slugs; a renamed repo silently loses its simulator.
const SIMS: Record<string, (s: Site["sims"]) => ReactNode> = {
  "backend-ticketeira": (s) => <TicketSim s={s} />,
  "raw-clang-crud": (s) => <QueueSim s={s} />,
};

export async function Projetos() {
  const site = await getSite();
  const { ui } = site;
  const { title, items, others } = site.projects;
  const featured = items.filter((p) => p.featured);
  const rest = items.filter((p) => !p.featured);

  return (
    <section id="projetos" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <SheetHeading n={3} total={6} label={ui.sheet} title={title} />

        {featured.length > 0 && (
          <div className="mt-10 flex flex-col gap-10">
            {featured.map((p, i) => {
              const sim = SIMS[p.slug]?.(site.sims);
              return (
                <Reveal key={p.slug} delay={0.05}>
                  {/* One plate per project: the pitch on the left, the thing to play with on the right. */}
                  <article className="sheet grid gap-8 p-6 md:grid-cols-12 md:p-8" data-cota>
                    <div className="flex flex-col gap-4 md:col-span-7">
                      <div className="flex items-start justify-between gap-4">
                        <span aria-hidden className="hollow font-serif text-6xl leading-[0.8]">
                          {two(i + 1)}
                        </span>
                        {p.status && (
                          <span className="rotate-[-4deg] border-2 border-stamp px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-stamp">
                            {p.status}
                          </span>
                        )}
                      </div>
                      <h3 translate={noTranslate(p)} className="m-0 font-serif text-3xl font-normal leading-tight text-text md:text-4xl">
                        {p.title}
                      </h3>
                      <p className={`m-0 ${body}`}>{p.summary}</p>
                      <Stack p={p} ui={ui} />
                      <RepoLink p={p} ui={ui} className="mt-auto border-t border-line pt-3" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-4 md:col-span-5">
                      {sim}
                      {p.details?.length ? (
                        // Native disclosure: open by default when there's no simulator to fill the column.
                        <details open={!sim} className="group border-t-[1.5px] border-ink pt-3">
                          <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-[11px] uppercase tracking-[0.1em] text-ink [&::-webkit-details-marker]:hidden">
                            {ui.specSheet}
                            <span aria-hidden className="text-base leading-none transition-transform duration-300 ease-fluid group-open:rotate-45">
                              +
                            </span>
                          </summary>
                          <Details p={p} className="mt-3 text-sm leading-relaxed text-muted" />
                        </details>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {rest.length > 0 && (
          <ul className="sheet mt-12 divide-y divide-line">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.05} className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:gap-8">
                <div className="flex flex-col gap-3 md:col-span-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink">{two(featured.length + i + 1)}</span>
                  <h3 translate={noTranslate(p)} className="m-0 font-serif text-2xl font-normal leading-tight text-text">
                    {p.title}
                  </h3>
                  <Stack p={p} ui={ui} />
                </div>
                <div className="flex flex-col gap-3 md:col-span-8">
                  <p className={`m-0 ${body}`}>{p.summary}</p>
                  <Details p={p} className="max-w-[65ch] text-sm leading-relaxed text-muted" />
                  <RepoLink p={p} ui={ui} />
                </div>
              </Reveal>
            ))}
          </ul>
        )}

        {others.items.length > 0 && (
          <div className="mt-14">
            <h3 className="m-0 font-mono text-xs font-normal uppercase tracking-[0.1em] text-ink">{others.title}</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-5 border-t-[1.5px] border-ink pt-5 md:grid-cols-3">
              {others.items.map((o) => (
                <li key={o.href}>
                  <a href={o.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-1">
                    <span
                      translate="no"
                      className="link-draw w-fit font-mono text-sm text-ink transition-colors duration-300 ease-fluid"
                    >
                      {o.title}
                    </span>
                    <span className="text-sm leading-relaxed text-muted">{o.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
