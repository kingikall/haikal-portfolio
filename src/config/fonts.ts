import {
  Space_Grotesk,
  Manrope,
  IBM_Plex_Mono,
} from "next/font/google";

// ==========================================
// DISPLAY FONT
// ==========================================

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

// ==========================================
// PRIMARY FONT
// ==========================================

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});

// ==========================================
// MONOSPACE FONT
// ==========================================

export const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  preload: false,
});

// ==========================================
// GLOBAL FONT VARIABLES
// ==========================================

export const fontVariables = [
  spaceGrotesk.variable,
  manrope.variable,
  ibmPlexMono.variable,
].join(" ");