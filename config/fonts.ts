import { Bitter, Nunito, JetBrains_Mono, IBM_Plex_Mono, Noto_Serif_Georgian } from "next/font/google";

export const bitter = Bitter({
  weight: ["400", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-serif",
})

export const nunito = Nunito({
  weight: ["400", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-sans",
})

export const jbMono = JetBrains_Mono({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-mono-jb",
})

export const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
})

export const notoSerifGeorgian = Noto_Serif_Georgian({
  weight: ["400", "600", "700", "800", "900"],
  subsets: ["latin", "georgian"],
  variable: "--font-serif-georgian",
})