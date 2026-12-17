"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

/**
 * Scroll suave (Lenis) ligado ao ticker do GSAP / ScrollTrigger.
 * As animações de cada secção estão em ./reveal.tsx: cada uma corre só
 * depois de os seus elementos estarem hidratados pelo React.
 */
export function MotionProvider() {
  useGSAP(() => {
    window.__motionReady = true;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ duration: 1.15, anchors: true, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      /* recalcula posições quando o conteúdo muda de altura (ex.: abrir uma FAQ) */
      let timer: number | undefined;
      const ro = new ResizeObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      ro.observe(document.body);

      return () => {
        ro.disconnect();
        window.clearTimeout(timer);
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });

    return () => mm.revert();
  });

  return null;
}
