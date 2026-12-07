import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site as de } from "@/content/de";
import { site as en } from "@/content/en";
import { type Locale, locales } from "@/content/locales";
import { site as pt } from "@/content/site";

// Link preview (LinkedIn, WhatsApp…): the hero as a 1200×630 sheet, one /{lang}/og.png per locale at
// build time. A route handler rather than opengraph-image.tsx because that convention exports a file
// with no extension, which nginx would serve as application/octet-stream.
// TTFs live in assets/og because the image renderer can't read the site's woff2 fonts.
const size = { width: 1200, height: 630 };
export const dynamic = "force-static"; // required by output: "export"
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

const font = (f: string) => readFile(join(process.cwd(), "assets/og", f));
const sites = { pt, en, de } satisfies Record<Locale, unknown>;

const INK = "#1f3fae";
const TEXT = "#16181f";
const STAMP = "#b83a17";
const PAPER = "#f4f2ec";
const mono = { fontFamily: "Plex Mono", fontSize: 15, letterSpacing: 2, textTransform: "uppercase" as const, color: INK };

type Run = { text: string; kind: "plain" | "marker" | "ink" };

// hero.title marks *word* (highlighted italic) and _word_ (ink italic). The renderer lays text out
// as flex items, so split into words (each a list of runs) to keep "implementação." together.
function words(title: string): Run[][] {
  const out: Run[][] = [[]];
  for (const seg of title.split(/(\*[^*]+\*|_[^_]+_)/)) {
    if (!seg) continue;
    const kind = seg.startsWith("*") ? "marker" : seg.startsWith("_") ? "ink" : "plain";
    const text = kind === "plain" ? seg : seg.slice(1, -1);
    text.split(" ").forEach((p, j) => {
      if (j > 0) out.push([]);
      if (p) out.at(-1)!.push({ text: p, kind });
    });
  }
  return out.filter((w) => w.length);
}

function Box({ x, y, w, h, title, sub, solid }: { x: number; y: number; w: number; h: number; title: string; sub: string; solid?: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        border: `2px solid ${INK}`,
        background: solid ? INK : PAPER,
        color: solid ? PAPER : TEXT,
      }}
    >
      <div style={{ fontFamily: solid ? "Newsreader" : "Plex Mono", fontStyle: solid ? "italic" : "normal", fontSize: solid ? 24 : 17 }}>{title}</div>
      <div style={{ fontFamily: "Plex Mono", fontSize: 11, opacity: 0.75 }}>{sub}</div>
    </div>
  );
}

const line = (left: number, top: number, width: number, height: number) => (
  <div style={{ position: "absolute", left, top, width, height, background: INK }} />
);

export async function GET(_req: Request, { params }: RouteContext<"/[lang]/og.png">) {
  const { lang } = await params;
  const site = sites[lang as Locale];
  const n = site.homelab.nodes;
  const [regular, italic, plexMono] = await Promise.all([
    font("Newsreader-Regular.ttf"),
    font("Newsreader-Italic.ttf"),
    font("IBMPlexMono-Regular.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
          backgroundImage:
            "linear-gradient(rgba(31,63,174,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(31,63,174,0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          padding: 40,
        }}
      >
        {/* Offset shadow + sheet, like .sheet on the site. */}
        <div style={{ position: "absolute", left: 52, top: 52, width: 1108, height: 538, background: "rgba(31,63,174,0.14)" }} />
        <div style={{ position: "relative", display: "flex", width: 1108, height: 538, border: `2px solid ${INK}`, background: PAPER, padding: "44px 48px" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 560, justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontFamily: "Newsreader", fontStyle: "italic", fontSize: 34, color: TEXT }}>
                {site.name}
                <span style={{ color: STAMP }}>.</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", marginTop: 26, fontFamily: "Newsreader", fontSize: site.hero.title.length > 55 ? 54 : 66, lineHeight: 1.02, color: TEXT, letterSpacing: -1.5 }}>
                {words(site.hero.title).map((w, i) => (
                  <div key={i} style={{ display: "flex", marginRight: 16 }}>
                    {w.map((r, j) => (
                      <span
                        key={j}
                        style={
                          r.kind === "plain"
                            ? {}
                            : {
                                fontStyle: "italic",
                                color: INK,
                                ...(r.kind === "marker" ? { backgroundImage: "linear-gradient(transparent 62%, rgba(31,63,174,0.18) 62%)" } : {}),
                              }
                        }
                      >
                        {r.text}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", marginTop: 22, fontFamily: "Newsreader", fontSize: 23, lineHeight: 1.35, color: "#4a4d59" }}>
                {site.hero.sub}
              </div>
            </div>
            {/* Dimension line with the tagline, as under the hero title. */}
            <div style={{ display: "flex", alignItems: "center", ...mono, fontSize: 13 }}>
              <div style={{ width: 2, height: 16, background: INK }} />
              <div style={{ width: 40, height: 2, background: INK, marginRight: 14 }} />
              {site.hero.tagline}
              <div style={{ width: 40, height: 2, background: INK, marginLeft: 14 }} />
              <div style={{ width: 2, height: 16, background: INK }} />
            </div>
          </div>

          {/* Fig. 1, simplified: host → template → three nodes. */}
          <div style={{ position: "relative", display: "flex", flexDirection: "column", width: 412, marginLeft: 40 }}>
            <div style={{ display: "flex", ...mono, fontSize: 12 }}>{site.homelab.figure}</div>
            <div style={{ position: "relative", display: "flex", width: 412, height: 330, marginTop: 34 }}>
              <Box x={106} y={0} w={200} h={62} title={n.host.title} sub={n.host.sub} solid />
              {line(205, 62, 2, 40)}
              <Box x={116} y={102} w={180} h={56} title={n.template.title} sub={n.template.sub} />
              {line(205, 158, 2, 40)}
              {line(64, 196, 284, 2)}
              {line(64, 196, 2, 40)}
              {line(346, 196, 2, 40)}
              {line(205, 196, 2, 40)}
              <Box x={0} y={236} w={128} h={56} title={n.no1.title} sub={n.no1.sub} />
              <Box x={142} y={236} w={128} h={56} title={n.no2.title} sub={n.no2.sub} />
              <Box x={284} y={236} w={128} h={56} title={n.no3.title} sub={n.no3.sub} />
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              right: -18,
              top: -22,
              display: "flex",
              border: `3px solid ${STAMP}`,
              background: PAPER,
              padding: "6px 14px",
              transform: "rotate(-6deg)",
              ...mono,
              fontSize: 15,
              color: STAMP,
            }}
          >
            {site.homelab.stamp}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: regular, style: "normal", weight: 400 },
        { name: "Newsreader", data: italic, style: "italic", weight: 400 },
        { name: "Plex Mono", data: plexMono, style: "normal", weight: 400 },
      ],
    },
  );
}
