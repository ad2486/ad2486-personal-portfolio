import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";

// Plex: an engineering-document voice that fits backend/infra work, instead of the create-next-app default.
export const fontSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const fontMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Newsreader: the drawing's lettering. Headings and the hand-annotated notes, italic included.
export const fontSerif = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
