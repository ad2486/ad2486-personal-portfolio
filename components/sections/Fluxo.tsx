import { CalendarIcon as Calendar } from "@phosphor-icons/react/ssr";
import { SheetHeading } from "@/components/SheetHeading";
import { getSite } from "@/content/i18n";

// Packet: a full-width carrier slides from -100% to 0% of the rail track, so its
// right-edge dot travels from the first marker to the last. Transform/opacity only.
// It moves linearly from 12% to 72% of the loop, so marker i is reached at
// 12% + 60% * i / (steps - 1); each marker flashes with the same period, delayed to that moment.
const LOOP_S = 4;
const keyframes = `@keyframes fluxo-packet {
  0%, 12% { transform: translateX(-100%); opacity: 0; }
  14% { opacity: 1; }
  72% { transform: translateX(0); opacity: 1; }
  86%, 100% { transform: translateX(0); opacity: 0; }
}
@keyframes fluxo-node {
  0% { opacity: 1; transform: scale(1.6); }
  18% { opacity: 0; transform: scale(1); }
  100% { opacity: 0; transform: scale(1); }
}`;
const arrival = (i: number, n: number) => LOOP_S * (0.12 + (0.6 * i) / (n - 1));

// Rail spans first marker center to last marker center: grid-cols-6 with gap-4
// puts the last column's start at 100% minus one column width.
const railEnd = "right-[calc((100%-5rem)/6-5px)]";

export async function Fluxo() {
  const site = await getSite();
  const { title, summary, steps, weekly } = site.flow;
  const last = steps.length - 1;

  return (
    <section id="deploy" className="py-16 md:py-24">
      <style>{keyframes}</style>
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <SheetHeading n={4} total={5} label={site.ui.sheet} title={title} />
        <p className="mt-6 max-w-[65ch] text-[15px] leading-relaxed text-muted md:text-base">{summary}</p>

        <div className="sheet relative mt-10 p-6 md:p-8" data-cota>
          <div className="relative">
            <div aria-hidden className={`absolute left-[5px] top-[4.5px] hidden h-px bg-ink lg:block ${railEnd}`} />
            <div aria-hidden className={`absolute left-[5px] top-[1.5px] hidden h-1.5 lg:block motion-reduce:hidden! ${railEnd}`}>
              <div className="relative h-full w-full animate-[fluxo-packet_4s_linear_infinite]">
                <span className="absolute right-0 top-0 size-1.5 translate-x-1/2 bg-stamp" />
              </div>
            </div>

            <ol className="m-0 list-none p-0 lg:grid lg:grid-cols-6 lg:gap-4">
              {steps.map((s, i) => (
                <li key={s.label} className="relative pb-8 pl-8 last:pb-0 lg:pb-0 lg:pl-0">
                  {i < last && (
                    <span aria-hidden className="absolute -bottom-[5px] left-[4.5px] top-[15px] w-px bg-ink lg:hidden" />
                  )}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-[5px] block size-2.5 lg:relative lg:top-0 lg:mb-4 ${
                      i === last ? "bg-ink" : "border-[1.5px] border-ink bg-bg"
                    }`}
                  >
                    {/* Flash when the packet passes; desktop only, like the packet. */}
                    <span
                      className="absolute inset-0 hidden bg-stamp opacity-0 lg:block lg:animate-[fluxo-node_4s_linear_infinite] motion-reduce:hidden!"
                      style={{ animationDelay: `${arrival(i, steps.length)}s` }}
                    />
                  </span>
                  <p translate={i < last ? "no" : undefined} className="m-0 font-mono text-sm text-ink">
                    {s.label}
                  </p>
                  <p className="m-0 mt-1 max-w-[40ch] text-xs leading-snug text-muted lg:max-w-[16ch]">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-8 flex max-w-[65ch] gap-3 border-l-2 border-stamp pl-4 text-muted">
          <Calendar size={16} aria-hidden className="mt-1 shrink-0 text-stamp" />
          <p className="m-0 font-serif text-base italic leading-relaxed">{weekly}</p>
        </div>
      </div>
    </section>
  );
}
