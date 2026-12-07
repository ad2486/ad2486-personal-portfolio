import { Button } from "@/components/Button";
import { HomelabDiagram } from "@/components/HomelabDiagram";
import { Reveal } from "@/components/Reveal";
import { getSite } from "@/content/i18n";

// hero.title marks emphasis inline: *word* = highlighted italic, _word_ = ink italic.
function Title({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*|_[^_]+_)/).map((part, i) => {
    if (part.startsWith("*")) return <i key={i} className="marker font-medium">{part.slice(1, -1)}</i>;
    if (part.startsWith("_")) return <i key={i} className="text-ink">{part.slice(1, -1)}</i>;
    return part;
  });
}

const crop = "pointer-events-none absolute h-5 w-5 border-ink";

export async function Hero() {
  const site = await getSite();
  const { hero, ui } = site;
  return (
    <section id="top" className="pb-12 pt-32 md:pb-20 md:pt-40">
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-10 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <span aria-hidden className={`${crop} left-1 top-1 border-l-[1.5px] border-t-[1.5px]`} />
        <span aria-hidden className={`${crop} right-1 top-1 border-r-[1.5px] border-t-[1.5px]`} />
        <span aria-hidden className={`${crop} bottom-1 left-1 border-b-[1.5px] border-l-[1.5px]`} />
        <span aria-hidden className={`${crop} bottom-1 right-1 border-b-[1.5px] border-r-[1.5px]`} />

        <div className="flex min-w-0 flex-col gap-6">
          {/* No Reveal: the avatar and name paint before hydration. */}
          <a href="#sobre" className="group flex w-fit items-center gap-4">
            <span className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, images.unoptimized */}
              <img
                src={site.avatar}
                alt={ui.avatarAlt}
                width={128}
                height={128}
                fetchPriority="high"
                className="h-16 w-16 rounded-full border-[1.5px] border-ink object-cover grayscale"
              />
              <span aria-hidden className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink font-mono text-[11px] text-bg">
                A
              </span>
            </span>
            <span className="flex flex-col">
              <span translate="no" className="font-serif text-2xl leading-tight text-text">{site.name}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink group-hover:underline">{ui.detailA} ↓</span>
            </span>
          </a>

          <Reveal>
            <h1 className="m-0 font-serif text-5xl font-normal leading-[0.98] tracking-[-0.03em] text-text sm:text-6xl xl:text-[80px]">
              <Title text={hero.title} />
            </h1>
          </Reveal>

          <Reveal delay={0.1} className="flex max-w-lg items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
            <span aria-hidden className="h-3.5 w-px bg-ink" />
            <span aria-hidden className="h-px flex-1 bg-ink" />
            <span>{hero.tagline}</span>
            <span aria-hidden className="h-px flex-1 bg-ink" />
            <span aria-hidden className="h-3.5 w-px bg-ink" />
          </Reveal>

          <Reveal delay={0.15}>
            <p className="m-0 max-w-[48ch] text-[17px] leading-relaxed text-muted">{site.about.paragraphs.at(-1)}</p>
            <p className="m-0 mt-2 font-mono text-xs text-muted">{site.location}</p>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-wrap gap-3">
            <Button href={hero.ctaPrimary.href}>{hero.ctaPrimary.label} ↓</Button>
            <Button href={hero.ctaSecondary.href} variant="ghost" external>
              {hero.ctaSecondary.label}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0">
          <HomelabDiagram homelab={site.homelab} />
        </Reveal>
      </div>
    </section>
  );
}
