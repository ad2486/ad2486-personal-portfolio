import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SheetHeading } from "@/components/SheetHeading";
import { getSite } from "@/content/i18n";

// Static thumbnail + link instead of an iframe: no third-party player or cookies on load.
const thumb = (id: string, size: "hq" | "mq") => `https://i.ytimg.com/vi/${id}/${size}default.jpg`;
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

const label = "m-0 border-b-[1.5px] border-ink pb-2 font-mono text-[11px] font-normal uppercase tracking-[0.1em] text-ink";
const linkClass =
  "group -my-2 inline-flex w-fit items-center gap-1.5 py-2 font-mono text-sm text-ink transition-colors duration-300 ease-fluid hover:text-[#132a7a]";

// Video titles are always Portuguese, whatever the page language.
const pt = "pt-BR";

export async function Canal() {
  const site = await getSite();
  const yt = site.content;
  return (
    <section id="canal" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <SheetHeading n={5} total={6} label={site.ui.sheet} title={yt.title} />

        <div className="mt-10 grid items-end gap-8 md:grid-cols-12 md:gap-10">
          <div className="flex flex-col gap-3 md:col-span-7">
            <p className="m-0 max-w-[40ch] font-serif text-2xl leading-snug text-text md:text-3xl">{yt.summary}</p>
            {yt.note && <p className="m-0 font-mono text-xs text-muted">{yt.note}</p>}
          </div>
          <dl className="sheet m-0 grid grid-cols-3 divide-x divide-line md:col-span-5">
            {yt.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1 p-4">
                <dt className="font-mono text-[10px] uppercase leading-snug tracking-[0.08em] text-muted">{s.label}</dt>
                <dd className="m-0 font-serif text-3xl tabular-nums text-ink md:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className={`${label} mt-14`}>{yt.featuredLabel}</h3>
        <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-2">
          {yt.featured.map((v, i) => (
            <Reveal as="li" key={v.id} delay={i * 0.05}>
              <a href={watch(v.id)} target="_blank" rel="noopener noreferrer" className="sheet group flex h-full flex-col" data-cota>
                <div className="relative overflow-hidden border-b-[1.5px] border-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, images.unoptimized */}
                  <img
                    src={thumb(v.id, "hq")}
                    alt=""
                    width={480}
                    height={270}
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover transition-transform duration-500 ease-fluid group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rotate-[-4deg] border-2 border-stamp bg-bg px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-stamp">
                    {v.views} {yt.viewsUnit}
                  </span>
                </div>
                <div className="flex flex-1 items-start justify-between gap-4 p-5">
                  <span lang={pt} className="font-serif text-xl leading-snug text-text transition-colors duration-300 ease-fluid group-hover:text-ink md:text-2xl">
                    {v.title}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="mt-1.5 shrink-0 text-ink transition-transform duration-300 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </ul>

        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
          <div>
            <h3 className={label}>{yt.popularLabel}</h3>
            <ul className="m-0 list-none divide-y divide-line p-0">
              {yt.popular.map((v) => (
                <li key={v.id}>
                  <a href={watch(v.id)} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export, images.unoptimized */}
                    <img
                      src={thumb(v.id, "mq")}
                      alt=""
                      width={320}
                      height={180}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-24 shrink-0 border border-ink object-cover md:w-28"
                    />
                    <span className="flex min-w-0 flex-col gap-1">
                      <span lang={pt} className="link-draw font-serif text-lg leading-snug text-text transition-colors duration-300 ease-fluid group-hover:text-ink">
                        {v.title}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {v.views} {yt.viewsUnit}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={label}>{yt.livesLabel}</h3>
            <p className="m-0 mt-4 text-sm leading-relaxed text-muted">{yt.livesSummary}</p>
            <ul className="m-0 mt-2 list-none divide-y divide-line p-0">
              {yt.lives.map((s) => (
                <li key={s.id}>
                  <a href={watch(s.id)} target="_blank" rel="noopener noreferrer" className="group flex items-baseline gap-4 py-4">
                    <span className="link-draw font-serif text-xl text-text transition-colors duration-300 ease-fluid group-hover:text-ink">
                      {s.title}
                    </span>
                    <span aria-hidden className="min-w-4 flex-1 translate-y-[-0.3em] border-b border-dotted border-line" />
                    <span className="shrink-0 font-mono text-xs uppercase tracking-[0.08em] text-ink">{s.count}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4">
              {[yt.allLives, yt.extra].map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <span className="link-draw">{l.label}</span>
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Button href={yt.channel.href} variant="ghost" external>
            {site.ui.viewChannel} <span translate="no">{yt.channel.label}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
