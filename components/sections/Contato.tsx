import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import { EmailLink } from "@/components/EmailLink";
import { SheetHeading } from "@/components/SheetHeading";
import { TechIcon } from "@/components/TechIcon";
import { getSite } from "@/content/i18n";

// Last sheet: where to find me.
export async function Contato() {
  const site = await getSite();
  const c = site.contact;
  return (
    <section id="contato" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <SheetHeading n={6} total={6} label={site.ui.sheet} title={c.title} />
        <ul className="sheet m-0 mt-10 max-w-3xl list-none divide-y divide-line p-0" data-cota>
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
      </div>
    </section>
  );
}
