import Image from "next/image";

import downloadCard from "../../../public/images/download-card.png";
import { StoreBadges } from "./store-badges";
import { Reveal, SplitReveal } from "@/components/motion/reveal";

export function Download() {
  return (
    <section id="download" className="relative z-10 scroll-mt-8 bg-white pb-20 pt-36 md:pb-24 md:pt-48">
      <div className="site-container">
        <div className="bg-lines relative grid items-center gap-8 rounded-[1.75rem] px-6 pb-12 text-white [--lines-gap:8.3%] md:px-12 lg:grid-cols-2 lg:pb-0">
          {/* telemóveis saem por cima do card e são cortados em baixo */}
          <Reveal className="relative -mt-20 lg:-mt-24 lg:self-stretch lg:[clip-path:inset(-50%_-50%_0_-50%)]">
            <Image
              src={downloadCard}
              alt="Dois ecrãs da aplicação: detalhe de produto e página inicial"
              sizes="(min-width: 1024px) 40rem, 90vw"
              className="float-soft h-auto w-full max-w-[40rem] lg:absolute lg:-left-[4%] lg:top-0 lg:w-[112%] lg:max-w-none"
            />
          </Reveal>

          <div className="lg:py-24">
            <SplitReveal className="font-display text-3xl leading-tight md:text-[3.1rem]">
              Baixe o aplicativo agora mesmo
            </SplitReveal>
            <Reveal as="p" className="mt-6 max-w-lg text-sm leading-relaxed text-white/85 md:text-base">
              Instala grátis, cria a tua conta em segundos e faz a primeira encomenda hoje. Tudo o
              que procuras, entregue à tua porta.
            </Reveal>
            <Reveal className="mt-8">
              <StoreBadges />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
