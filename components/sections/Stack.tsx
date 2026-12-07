import { Reveal } from "@/components/Reveal";
import { SheetHeading } from "@/components/SheetHeading";
import { TechIcon } from "@/components/TechIcon";
import { getSite } from "@/content/i18n";

export async function Stack() {
  const site = await getSite();
  const { title, groups } = site.stack;
  return (
    <section id="stack" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <SheetHeading n={2} total={5} label={site.ui.sheet} title={title} />
        <div className="sheet mt-10 divide-y divide-line" data-cota>
          {groups.map((g, gi) => {
            const studying = g.id === "studying";
            return (
              <Reveal key={g.id} delay={gi * 0.06} className="flex flex-col gap-3 px-5 py-4 md:flex-row md:items-baseline md:gap-8">
                <h3 className="m-0 shrink-0 font-mono text-[11px] font-normal uppercase tracking-[0.1em] text-ink md:w-36">{g.title}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2.5" aria-label={g.title}>
                  {g.items.map((it) => (
                    <li key={it.label} className={`group flex items-center gap-2 text-[15px] ${studying ? "text-muted" : "text-text"}`}>
                      <TechIcon
                        icon={it.icon}
                        size={16}
                        className="shrink-0 text-ink transition-colors duration-300 ease-fluid group-hover:text-[var(--brand,var(--color-ink))]"
                      />
                      <span translate="no">{it.label}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
