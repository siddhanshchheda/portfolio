import type { Metadata } from "next";
import {
  Caveat,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Reenie_Beanie,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const caveat = Caveat({
  variable: "--font-hand-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const reenieBeanie = Reenie_Beanie({
  variable: "--font-hand-note",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Siddhansh Bharat Chheda — Designer, Video Maker & Builder",
  description:
    "Hi, I’m Siddh. I learn by making things. Designer, video maker, builder and curious human.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${caveat.variable} ${reenieBeanie.variable} h-full scroll-smooth antialiased`}
    >
      <body className="paper-surface min-h-full text-[#171717] selection:bg-[#1D4ED8] selection:text-white">
        {children}
      </body>
    </html>
  );
}
