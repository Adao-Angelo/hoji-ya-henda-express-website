import Image, { type StaticImageData } from "next/image";

import login from "../../../public/images/cards/login.png";
import pesquisa from "../../../public/images/cards/pesquisa.png";
import produtos from "../../../public/images/cards/produtos.png";
import { Reveal } from "@/components/motion/reveal";

const screens: {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  textTop?: boolean;
}[] = [
  {
    title: "Login",
    text: "Entra com o teu número de telefone ou com a conta Google, em segundos.",
    image: login,
    alt: "Ecrã de login da aplicação",
  },
  {
    title: "Produtos",
    text: "Descobre novidades e promoções por categoria, logo no ecrã inicial.",
    image: produtos,
    alt: "Ecrã inicial com produtos",
    textTop: true,
  },
  {
    title: "Pesquisa",
    text: "Escreve o que procuras e filtra por categoria até encontrares o produto certo.",
    image: pesquisa,
    alt: "Ecrã de pesquisa de calçado",
  },
];

export function AppScreens() {
  return (
    <section id="produtos" className="py-16 md:py-24">
      <Reveal as="ul" group className="site-container grid gap-6 md:grid-cols-3">
        {screens.map((s) => {
          const text = (
            <div className="px-5 py-5">
              <h3 className="font-display text-lg">{s.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          );

          return (
            <li
              key={s.title}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_0_0_1px_var(--hair),0_20px_40px_-30px_rgba(0,0,0,0.25)]"
            >
              {s.textTop && text}
              <div className="relative mx-1 mt-1 h-[28rem] overflow-hidden md:h-[30rem] rounded-[1.4rem] bg-brand-soft">
                <Image
                  src={s.image}
                  alt={s.alt}
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="absolute left-1/2 top-8 h-auto w-[96%] -translate-x-1/2 transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-4"
                />
              </div>
              {!s.textTop && text}
            </li>
          );
        })}
      </Reveal>
    </section>
  );
}
