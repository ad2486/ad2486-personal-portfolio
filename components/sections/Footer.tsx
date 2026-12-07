import { getSite } from "@/content/i18n";

// The sheet's title block: author, place, sheet count. Back-to-top sits beside it.
export async function Footer() {
  const site = await getSite();
  const cell = "flex items-center px-4 py-2.5";
  return (
    <footer className="mt-8 border-t-[1.5px] border-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        {/* Padding sits on the link (tap area); the underline sits on the text span. */}
        <a href="#top" className="group -my-2 w-fit py-2 font-mono text-xs text-ink">
          <span className="link-draw">↑ {site.ui.backToTop}</span>
        </a>
        <div className="flex w-fit flex-wrap divide-x-[1.5px] divide-ink border-[1.5px] border-ink bg-bg font-mono text-[11px] uppercase tracking-[0.06em] text-text">
          <span translate="no" className={cell}>© {new Date().getFullYear()} {site.name}</span>
          <span className={cell}>{site.location}</span>
          <span className={cell}>{site.ui.sheet} 05 / 05</span>
        </div>
      </div>
    </footer>
  );
}
