import type { Metadata, Viewport } from "next";
import { Archivo, Zen_Kaku_Gothic_New } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";
import "./globals.css";

const zenKaku = Zen_Kaku_Gothic_New({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-zen",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name} | アプリとゲームの個人開発`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "ja_JP", siteName: site.name },
  twitter: { card: "summary_large_image", creator: site.xHandle },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" data-scroll-behavior="smooth" className={`${zenKaku.variable} ${archivo.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          本文へ移動
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
