"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const MOTION = "(prefers-reduced-motion: no-preference)";

type ImageTrailProps = {
  images: StaticImageData[];
  /** distância (px) que o ponteiro percorre até aparecer a imagem seguinte */
  threshold?: number;
  /** tempo (s) que cada imagem fica visível até desaparecer */
  duration?: number;
  /** quantas imagens podem estar no ecrã ao mesmo tempo */
  poolSize?: number;
  className?: string;
};

/**
 * Rasto de imagens: ao mexer o rato (ou arrastar o dedo) por cima da área,
 * vão aparecendo fotos que encolhem e desaparecem atrás do ponteiro.
 * Sem interação, um rasto automático percorre a área para a secção não ficar parada.
 * Com "reduzir movimento" ligado não faz nada (fica só o fundo).
 */
export function ImageTrail({
  images,
  threshold = 80,
  duration = 1.4,
  poolSize = 14,
  className,
}: ImageTrailProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const area = ref.current;
      if (!area) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-trail-item]", area);
        let next = 0;
        let z = 1;
        let last: { x: number; y: number } | null = null;
        let lastPointer = 0;
        let visible = false;

        const show = (x: number, y: number) => {
          const item = items[next];
          next = (next + 1) % items.length;
          const { width, height } = item.getBoundingClientRect();

          gsap.killTweensOf(item);
          gsap.set(item, {
            x: x - width / 2,
            y: y - height / 2,
            zIndex: z++,
            rotate: gsap.utils.random(-12, 12),
            scale: 0.6,
            opacity: 0,
          });
          gsap
            .timeline()
            .to(item, { opacity: 1, scale: 1, duration: 0.45, ease: "expo.out" })
            .to(
              item,
              { opacity: 0, scale: 0.75, y: `+=${height * 0.25}`, duration: 0.6, ease: "power2.in" },
              duration,
            );
        };

        const move = (x: number, y: number) => {
          if (!last) {
            last = { x, y };
            show(x, y);
            return;
          }
          if (Math.hypot(x - last.x, y - last.y) < threshold) return;
          last = { x, y };
          show(x, y);
        };

        const onPointerMove = (e: PointerEvent) => {
          const r = area.getBoundingClientRect();
          lastPointer = performance.now();
          move(e.clientX - r.left, e.clientY - r.top);
        };
        const onPointerLeave = () => {
          last = null;
        };

        area.addEventListener("pointermove", onPointerMove);
        area.addEventListener("pointerleave", onPointerLeave);

        /* rasto automático em forma de "8" quando ninguém mexe o ponteiro há 2 s */
        let t = 0;
        const auto = () => {
          if (!visible || performance.now() - lastPointer < 2000) return;
          t += gsap.ticker.deltaRatio() * 0.012;
          const r = area.getBoundingClientRect();
          move(
            r.width / 2 + Math.sin(t) * r.width * 0.36,
            r.height / 2 + Math.sin(t * 2) * r.height * 0.22,
          );
        };
        gsap.ticker.add(auto);

        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        io.observe(area);

        return () => {
          area.removeEventListener("pointermove", onPointerMove);
          area.removeEventListener("pointerleave", onPointerLeave);
          gsap.ticker.remove(auto);
          io.disconnect();
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {Array.from({ length: poolSize }, (_, i) => (
        <div
          key={i}
          data-trail-item
          className="pointer-events-none absolute left-0 top-0 h-48 w-36 overflow-hidden rounded-2xl opacity-0 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] will-change-transform md:h-[17rem] md:w-52"
        >
          <Image
            src={images[i % images.length]}
            alt=""
            fill
            sizes="(min-width: 768px) 13rem, 9rem"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
