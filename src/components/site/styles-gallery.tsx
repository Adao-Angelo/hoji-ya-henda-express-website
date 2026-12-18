import Image, { type StaticImageData } from "next/image";

import { GalleryPin } from "@/components/motion/reveal";

import socialFeminino from "../../../public/images/estilos/01-social-feminino.png";
import casualMasculino from "../../../public/images/estilos/02-casual-masculino.png";
import casualFeminino from "../../../public/images/estilos/03-casual-feminino.png";
import socialMasculino from "../../../public/images/estilos/04-social-masculino.png";

/* Galeria "estilo e elegância" — fotos em public/images/estilos/ */
const looks: {
  n: string;
  title: string;
  image: StaticImageData;
  alt: string;
}[] = [
  {
    n: "01.",
    title: "Social feminino",
    image: socialFeminino,
    alt: "Mulher com fato azul-marinho e mala preta",
  },
  {
    n: "02.",
    title: "Casual masculino",
    image: casualMasculino,
    alt: "Homem com camisa castanha e calças de linho",
  },
  {
    n: "03.",
    title: "Casual feminino",
    image: casualFeminino,
    alt: "Mulher com vestido castanho e mala bege",
  },
  {
    n: "04.",
    title: "Social masculino",
    image: socialMasculino,
    alt: "Homem com fato verde às riscas",
  },
];

const series = [...looks, ...looks];

function Look({
  look,
  hidden,
}: {
  look: (typeof looks)[number];
  hidden?: boolean;
}) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="group relative aspect-360/700 w-[70vw] flex-none overflow-hidden bg-ink-3 text-white sm:w-[45vw] lg:w-[20vw]"
    >
      <Image
        src={look.image}
        alt={hidden ? "" : look.alt}
        fill
        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 70vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-5 pt-24">
        <p className="font-display text-base">{look.n}</p>
        <h3 className="mt-4 font-display text-sm md:text-base">{look.title}</h3>
        <p className="mt-2 text-sm text-white/85">Estilo e Elegância</p>
      </div>
    </li>
  );
}

export function StylesGallery() {
  return (
    <GalleryPin
      id="estilos"
      className="relative overflow-hidden bg-white py-16 md:py-20"
    >
      {/* carrossel contínuo: a lista é repetida para o loop não ter corte */}
      <div data-gallery-track className="relative origin-top">
        {/* 5 fotos por ecrã em ecrãs grandes: cada série tem as 4 fotos duas vezes
            (8 × 20vw = 160vw) para cobrir sempre a largura do ecrã durante o loop */}
        <ul className="marquee" style={{ animationDuration: "30s" }}>
          {series.map((l, i) => (
            <Look key={`${l.n}-${i}`} look={l} hidden={i >= looks.length} />
          ))}
          {series.map((l, i) => (
            <Look key={`${l.n}-${i}-copy`} look={l} hidden />
          ))}
        </ul>

        {/* escurece só as fotos quando a secção seguinte sobe por cima; 4% mais larga
            de cada lado para cobrir o ecrã mesmo com o track a scale 0.94 */}

        <div
          data-gallery-shade
          className="pointer-events-none absolute inset-x-[-4%] inset-y-0 bg-black opacity-0"
        />
      </div>
    </GalleryPin>
  );
}
