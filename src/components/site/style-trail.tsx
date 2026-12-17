import { ImageTrail } from "@/components/motion/image-trail";
import { Reveal, SplitReveal } from "@/components/motion/reveal";

import socialFeminino from "../../../public/images/estilos/01-social-feminino.png";
import casualMasculino from "../../../public/images/estilos/02-casual-masculino.png";
import casualFeminino from "../../../public/images/estilos/03-casual-feminino.png";
import socialMasculino from "../../../public/images/estilos/04-social-masculino.png";
import conjuntoNike from "../../../public/images/produtos/conjunto-nike-preto.webp";
import sandaliaSalto from "../../../public/images/produtos/sandalia-salto-preta.webp";
import sapatoXadrez from "../../../public/images/produtos/sapato-social-xadrez.webp";
import tenisAirForce from "../../../public/images/produtos/tenis-air-force-branco.webp";
import tenisNikeRosa from "../../../public/images/produtos/tenis-nike-rosa.webp";
import vestidoVerde from "../../../public/images/produtos/vestido-verde-agua.webp";

/* looks e produtos alternados, para o rasto misturar pessoas e peças */
const trailImages = [
  socialFeminino,
  tenisNikeRosa,
  casualMasculino,
  vestidoVerde,
  casualFeminino,
  sapatoXadrez,
  socialMasculino,
  conjuntoNike,
  sandaliaSalto,
  tenisAirForce,
];

const categories = ["Mulher", "Homem", "Calçado", "Crianças", "Casa"];

export function StyleTrail() {
  return (
    // z-10: sobe por cima da galeria, que fica presa (pin) enquanto esta secção entra
    <section
      id="descobrir"
      className="bg-lines bg-lines-plain relative z-10 overflow-hidden text-white [--lines-gap:8.3%]"
    >
      <ImageTrail images={trailImages} className="absolute inset-0 z-0 touch-pan-y" />

      <div className="site-container pointer-events-none relative z-10 flex min-h-svh flex-col items-center justify-center py-24 text-center">
        <Reveal as="p" className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-white/80 md:text-sm">
          Novidades todas as semanas
        </Reveal>

        <SplitReveal
          as="h2"
          className="mt-6 max-w-3xl font-display text-[2.2rem] leading-[1.1] tracking-tight sm:text-5xl md:text-[4.2rem]"
        >
          Descobre o teu estilo
        </SplitReveal>

        <Reveal as="p" className="mt-6 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
          Das peças do dia a dia aos looks para ocasiões especiais: milhares de opções das melhores
          lojas, sempre a um toque de distância.
        </Reveal>

        <Reveal as="ul" group className="mt-10 flex flex-wrap justify-center gap-2.5">
          {categories.map((c) => (
            <li
              key={c}
              className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm backdrop-blur-sm"
            >
              {c}
            </li>
          ))}
        </Reveal>

        <Reveal as="p" className="mt-12 flex items-center gap-2 text-xs text-white/55">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.6]">
            <path d="M5 3l14 7-6 2-2 6-6-15Z" strokeLinejoin="round" />
          </svg>
          <span className="hidden md:inline">Mexe o rato por aqui</span>
          <span className="md:hidden">Arrasta o dedo por aqui</span>
        </Reveal>
      </div>
    </section>
  );
}
