import { Albert_Sans, Gowun_Batang } from "next/font/google";
import type { Lang } from "@/lib/content";
import Motion from "./Motion";
import "@/app/globals.css";

const display = Gowun_Batang({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-display" });
const body = Albert_Sans({ subsets: ["latin"], variable: "--font-body" });

// El <html> de las dos versiones: español en / e inglés en /en
export default function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`}>
      <body>
        {/* sin JavaScript no hay animaciones de entrada: que se vea todo igual */}
        <noscript>
          <style>{`[style*="opacity"],.mask>span{opacity:1!important;transform:none!important}.bow-line{stroke-dasharray:none!important}`}</style>
        </noscript>
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
