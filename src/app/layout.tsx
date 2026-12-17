import type { Metadata } from "next";
import { Krona_One, Poppins } from "next/font/google";
import { MotionProvider } from "@/components/motion/motion-provider";

import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const krona = Krona_One({
  variable: "--font-krona",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Hoji Ya Henda Express",
  description:
    "O que procuras, está mais perto de ti. Compra roupa, calçado e muito mais com entrega em casa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt"
      className={`${poppins.variable} ${krona.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* esconde os elementos animados antes do JS (sem "piscar");
            se o JS não arrancar em 4s, mostra tudo na mesma */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches){var d=document.documentElement;d.classList.add('motion-ok');setTimeout(function(){if(!window.__motionReady)d.classList.remove('motion-ok')},4000)}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <MotionProvider />
      </body>
    </html>
  );
}
