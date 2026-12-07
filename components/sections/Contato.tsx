import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/Button";
import { EmailLink } from "@/components/EmailLink";
import { SheetHeading } from "@/components/SheetHeading";
import { TechIcon } from "@/components/TechIcon";
import { getSite } from "@/content/i18n";

// Last sheet: where to find me (left) and the YouTube channel (right).
export async function Contato() {
  const site = await getSite();
  const c = site.contact;
  const yt = site.content;
  return (
    <section id="contato" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <SheetHeading n={5} total={5} label={site.ui.sheet} title={c.title} />
        <div className="mt-10 grid items-start gap-10 md:grid-cols-12">
          <ul className="sheet m-0 list-none divide-y divide-line p-0 md:col-span-7" data-cota>
            {c.links.map((l) => {
              const body = (
                <>
                  <TechIcon icon={l.icon} size={18} className="shrink-0 text-ink" />
                  <span className="min-w-0 flex-1">
                    <span className="link-draw font-serif text-xl text-text transition-colors duration-300 ease-fluid group-hover:text-ink">
                      {l.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-ink transition-transform duration-300 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </>
              );
              const className = "group flex items-center gap-4 px-5 py-4 transition-colors duration-300 ease-fluid hover:bg-surface-2";
              return (
                <li key={l.label}>
                  {l.email ? (
                    <EmailLink user={l.email.user} domain={l.email.domain} className={className}>
                      {body}
                    </EmailLink>
                  ) : (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={className}>
                      {body}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <aside className="flex flex-col gap-5 md:col-span-5">
            <h3 className="m-0 border-b-[1.5px] border-ink pb-2 font-mono text-[11px] font-normal uppercase tracking-[0.1em] text-ink">
              {yt.title}
            </h3>
            <p className="m-0 font-serif text-2xl leading-snug text-text">{yt.summary}</p>
            <dl className="sheet m-0 grid grid-cols-2 divide-x divide-line">
              {yt.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1 p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">{s.label}</dt>
                  <dd className="m-0 font-serif text-4xl tabular-nums text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <Button href={yt.channel.href} variant="ghost" external>
                {site.ui.viewChannel} <span translate="no">{yt.channel.label}</span>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
