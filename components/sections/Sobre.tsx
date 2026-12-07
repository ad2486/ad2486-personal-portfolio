import { HatchPortrait } from "@/components/HatchPortrait";
import { SheetHeading } from "@/components/SheetHeading";
import { getSite } from "@/content/i18n";

export async function Sobre() {
  const site = await getSite();
  const { title, paragraphs, languages } = site.about;
  const { ui } = site;
  return (
    <section id="sobre" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <SheetHeading n={1} total={5} label={ui.sheet} title={title} />
        <div className="mt-10 grid items-start gap-12 md:grid-cols-12">
          <figure className="sheet m-0 flex flex-col gap-3 p-3 md:col-span-5" data-cota>
            <HatchPortrait src={site.avatar} alt={ui.avatarAlt} lensLabel={`A · ${ui.lensLabel}`} />
            <figcaption className="flex flex-col gap-1 border-t border-line px-1 pt-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink">{ui.detailA}</span>
              <span className="font-serif text-sm italic text-muted">{ui.lensHint}</span>
            </figcaption>
          </figure>
          <div className="md:col-span-7">
            <div className="max-w-[60ch] space-y-4 text-[17px] leading-relaxed text-text">
              {paragraphs.map((p, i) => (
                <p key={p} className={i === 0 ? "font-serif text-2xl leading-snug md:text-3xl" : "text-muted"}>
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.08em] text-ink">{ui.languagesTitle}</p>
            <dl className="sheet mt-3 max-w-md divide-y divide-line">
              {languages.map((l) => (
                <div key={l.name} className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="font-serif text-lg text-text">{l.name}</dt>
                  <dd className="font-mono text-xs text-muted">{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
