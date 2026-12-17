import Image from "next/image";

import { fakeAvatarUrl } from "@/lib/fake-avatar";

import { Reveal, SplitReveal } from "@/components/motion/reveal";
import hero from "../../../public/images/hero.png";
import { StoreBadges } from "./store-badges";

/* avatares falsos dos utilizadores */
const avatars = ["ana", "joão", "Luisa", "pedro", "diana", "rui"];

export function Hero() {
  return (
    <section className="bg-lines relative overflow-hidden pt-20 text-white">
      {/* pontos de luz: um em baixo à esquerda e outro no canto superior, atrás do menu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 size-[34rem] rounded-full bg-white/[0.09] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-48 size-[32rem] rounded-full bg-white/[0.1] blur-[120px]"
      />

      <div className="site-container relative grid min-h-[calc(100svh-5rem)] items-center gap-10 py-16 lg:min-h-[57rem] lg:grid-cols-[1.1fr_1fr] lg:py-0">
        <div className="relative z-10 min-w-0 max-w-2xl lg:pt-28">
          <Reveal onLoad delay={0.7} className="flex items-center gap-4">
            <ul className="flex -space-x-2.5" aria-hidden="true">
              {avatars.map((seed) => (
                <li
                  key={seed}
                  className="size-9 overflow-hidden rounded-full border-2 border-white bg-ink-3"
                >
                  <Image
                    src={fakeAvatarUrl(seed, 72)}
                    alt=""
                    width={36}
                    height={36}
                    className="size-full object-cover"
                  />
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/90 md:text-base">
              +1.000 Usuários
            </p>
          </Reveal>

          <SplitReveal
            as="h1"
            onLoad
            delay={0.15}
            className="mt-6 font-display text-[2.1rem] leading-[1.15] tracking-tight sm:text-5xl lg:text-[2.9rem] xl:text-[3.4rem]"
          >
            O que procuras,
            <br className="hidden sm:block" /> está mais perto de ti.
          </SplitReveal>

          <SplitReveal
            as="p"
            onLoad
            delay={0.45}
            className="mt-6 max-w-160 text-[0.95rem] leading-9 text-white/90 md:text-base"
          >
            Roupa, calçado e acessórios das melhores lojas, num só aplicativo.
            Escolhe, encomenda e recebe em casa em até 24 horas — e só pagas
            quando o produto chega às tuas mãos.
          </SplitReveal>

          <Reveal onLoad delay={0.9} className="mt-8">
            <StoreBadges />
          </Reveal>
        </div>

        {/* telemóvel inclinado: tamanho limitado para caber inteiro na secção */}
        <Reveal
          onLoad
          delay={0.35}
          from={{ y: 120, rotate: 5 }}
          className="relative mx-auto w-56 py-10 sm:w-[18rem] lg:w-100 lg:py-0 xl:w-146"
        >
          <Image
            src={hero}
            alt="Aplicação Hoji Ya Henda Express aberta no telemóvel"
            className="h-auto w-full rotate-[-42deg] drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
            sizes="(min-width: 1280px) 36.5rem, (min-width: 1024px) 25rem, 18rem"
            loading="eager"
            fetchPriority="high"
          />
        </Reveal>
      </div>
    </section>
  );
}
