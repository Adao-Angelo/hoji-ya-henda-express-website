"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const EASE = "expo.out";
const MOTION = "(prefers-reduced-motion: no-preference)";

type Tag = "div" | "ul" | "ol" | "p" | "h1" | "h2" | "section";

type BaseProps = {
  as?: Tag;
  className?: string;
  children?: ReactNode;
  /** anima ao carregar (hero) em vez de quando entra no ecrã */
  onLoad?: boolean;
  delay?: number;
  id?: string;
};

/**
 * Bloco que sobe e aparece. Com `group`, os filhos diretos aparecem em sequência.
 * Corre depois de os próprios elementos estarem hidratados (sem erros de hidratação).
 */
export function Reveal({
  as = "div",
  className,
  children,
  onLoad,
  delay = 0,
  group,
  from,
  id,
}: BaseProps & { group?: boolean; from?: gsap.TweenVars }) {
  const ref = useRef<HTMLDivElement>(null);
  // a tag varia (div, ul, p…); para o TypeScript tratamos como div
  const Comp = as as "div";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const targets = group ? Array.from(el.children) : el;
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: group ? 40 : 48, ...from },
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: onLoad ? 1.4 : 1.2,
            ease: EASE,
            delay,
            stagger: group ? 0.1 : 0,
            scrollTrigger: onLoad
              ? undefined
              : { trigger: el, start: "top 88%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const marker = group ? { "data-reveal-group": "" } : { "data-reveal": "" };
  return (
    <Comp ref={ref} id={id} className={className} {...marker}>
      {children}
    </Comp>
  );
}

/** Texto cujas linhas sobem por trás de uma máscara (como o texto do menu). */
export function SplitReveal({
  as = "h2",
  className,
  children,
  onLoad,
  delay = 0,
  id,
}: BaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Comp = as as "div";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { autoAlpha: 1 });
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.09,
              ease: EASE,
              delay,
              scrollTrigger: onLoad
                ? undefined
                : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Comp ref={ref} id={id} className={className} data-title="">
      {children}
    </Comp>
  );
}

/** Galeria: fica presa enquanto a secção seguinte sobe por cima, e escurece. */
export function GalleryPin({
  className,
  children,
  id,
}: {
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "bottom bottom",
            end: "+=100%",
            pin: true,
            pinSpacing: false,
            scrub: true,
          },
        });
        tl.fromTo(
          "[data-gallery-shade]",
          { opacity: 0 },
          { opacity: 1, ease: "none" },
          0,
        );
        tl.fromTo(
          "[data-gallery-track]",
          { scale: 1 },
          { scale: 0.94, ease: "none" },
          0,
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}

/** Nome gigante do rodapé: sobe de baixo para cima ao chegar ao fim da página. */
export function FooterName({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const footer = el?.closest("footer");
      if (!el || !footer) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.fromTo(
          el,
          { yPercent: 100 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "bottom-=450 bottom",
              end: "bottom bottom",
              scrub: 0.8,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Número que conta de 0 até `value` quando entra no ecrã.
 * O HTML do servidor já traz o valor final (bom para SEO e para quem não tem JS).
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 2,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    `${prefix}${Math.round(n).toLocaleString("pt-PT")}${suffix}`;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const counter = { n: 0 };
        el.textContent = format(0);
        gsap.to(counter, {
          n: value,
          duration,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = format(counter.n);
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
        return () => {
          el.textContent = format(value);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}

/**
 * Passos do "Como funciona": ao fazer scroll, o passo que está a meio do ecrã
 * fica selecionado (círculo preto, número branco) e a linha até ao seguinte enche.
 */
export function ScrollSteps({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const steps = gsap.utils.toArray<HTMLElement>(".step", el);
      steps.forEach((step, i) => {
        const isLast = i === steps.length - 1;
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          // o último continua selecionado até sair do ecrã
          end: isLast ? "bottom top" : "bottom 60%",
          toggleClass: { targets: step, className: "is-active" },
          onUpdate: isLast
            ? undefined
            : (self) =>
                step.style.setProperty(
                  "--step-progress",
                  self.progress.toFixed(3),
                ),
          onLeave: isLast
            ? undefined
            : () => step.style.setProperty("--step-progress", "1"),
          onLeaveBack: () => step.style.setProperty("--step-progress", "0"),
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
