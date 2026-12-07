import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { locales, localeLabel } from "@/content/locales";
import { site } from "@/content/site";
import { fontMono, fontSans, fontSerif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 | ${site.name}`,
};

// Unmatched URLs have no locale, so this page is pt-BR with links to every language.
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${fontSans.variable} ${fontMono.variable} ${fontSerif.variable} antialiased`}>
      <body className="font-sans">
        {/* A sheet that isn't in the set: "Folha 404 / 05", with the stamp of the drawing office. */}
        <main className="mx-auto flex min-h-[100dvh] max-w-3xl items-center px-4">
          <div className="sheet relative flex w-full flex-col items-start gap-6 p-8 md:p-12">
            <span
              aria-hidden
              className="absolute right-6 top-6 rotate-[-6deg] border-2 border-stamp px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-stamp"
            >
              Não consta
            </span>
            <div className="flex items-end gap-5 border-b-[1.5px] border-ink pb-4">
              <span aria-hidden className="hollow font-serif text-[96px] leading-[0.8] md:text-[140px]">
                404
              </span>
              <span className="pb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                {site.ui.sheet} 404 / 05
              </span>
            </div>
            <h1 className="m-0 text-balance font-serif text-4xl font-normal tracking-tight text-text md:text-6xl">
              {site.ui.notFoundTitle}
            </h1>
            <Button href="/pt/">{site.ui.notFoundCta}</Button>
            <ul className="m-0 flex list-none gap-4 p-0 font-mono text-xs text-muted">
              {locales.map((l) => (
                <li key={l}>
                  <a href={`/${l}/`} lang={l} className="transition-colors duration-300 hover:text-ink">
                    {localeLabel[l].name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </body>
    </html>
  );
}
