import Image, { type StaticImageData } from "next/image";
import type { ComponentType } from "react";

import login from "../../../public/images/cards/login.png";
import pesquisa from "../../../public/images/cards/pesquisa.png";
import produtos from "../../../public/images/cards/produtos.png";
import conjuntoNike from "../../../public/images/produtos/conjunto-nike-preto.webp";
import sandaliaSalto from "../../../public/images/produtos/sandalia-salto-preta.webp";
import sapatoXadrez from "../../../public/images/produtos/sapato-social-xadrez.webp";
import tenisAirForce from "../../../public/images/produtos/tenis-air-force-branco.webp";
import tenisNikeRosa from "../../../public/images/produtos/tenis-nike-rosa.webp";
import { Reveal } from "@/components/motion/reveal";

/* caixas flutuantes por cima do telemóvel (decorativas — o ecrã já tem alt) */
function LoginFloat() {
  return (
    <div aria-hidden="true">
      {/* campo telefone: sai do telemóvel para a esquerda */}
      <div className="absolute w-[67%] rounded-2xl bg-white px-4 py-3 shadow-[0_14px_36px_-12px_rgba(17,17,40,0.22)] transition-transform duration-700 ease-[var(--ease-out)] md:px-5 md:py-3.5 left-[6%] top-[50%] group-hover:-translate-y-2">
        <p className="text-xs text-muted">Telefone</p>
        <div className="mt-2 flex items-center gap-3">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-[#9aa6bd]">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
          </svg>
          <span className="text-base font-semibold tracking-wide text-ink">942-917-273</span>
        </div>
      </div>

      {/* campo senha: mais abaixo e desviado para a direita */}
      <div className="absolute w-[67%] rounded-2xl bg-white px-4 py-3 shadow-[0_14px_36px_-12px_rgba(17,17,40,0.22)] transition-transform duration-700 ease-[var(--ease-out)] md:px-5 md:py-3.5 right-[6%] top-[69%] group-hover:-translate-y-3">
        <p className="text-xs text-muted">Senha</p>
        <div className="mt-2 flex items-center gap-3">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-[#9aa6bd]">
            <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4V7Z" />
          </svg>
          <span className="flex-1 truncate text-base font-bold leading-none tracking-[0.05em] text-ink">••••••••••••</span>
          <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-[#9aa6bd]">
            <path d="M12 5C6.5 5 2.7 9.4 1.5 12c1.2 2.6 5 7 10.5 7s9.3-4.4 10.5-7C21.3 9.4 17.5 5 12 5Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-2.2a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

const searchCategories = [
  { label: "Ténis", image: tenisNikeRosa },
  { label: "Sandálias", image: sandaliaSalto },
  { label: "Sociais", image: sapatoXadrez },
];

const searchResults = [
  { name: "Sapato social xadrez", price: "32.000 Kz", image: sapatoXadrez },
  { name: "Ténis Air Force branco", price: "35.000 Kz", image: tenisAirForce },
];

/* painel de pesquisa: sai do telemóvel para a esquerda, inteiro e com todos os cantos redondos */
function SearchFloat() {
  return (
    <div
      aria-hidden="true"
      className="absolute left-[6%] top-[11%] w-[66%] rounded-2xl bg-white p-3 shadow-[0_14px_36px_-12px_rgba(17,17,40,0.22)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-3 md:p-3.5"
    >
      <div className="flex items-center gap-2 rounded-lg border border-[#e6eaf2] bg-[#f3f5f9] px-2.5 py-1.5">
        <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-none stroke-[#9aa6bd] stroke-[1.6]">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.3 15.3 5.2 5.2" strokeLinecap="round" />
        </svg>
        <span className="text-xs font-medium text-ink">Calçados</span>
      </div>

      <ul className="mt-4 grid grid-cols-3 gap-2">
        {searchCategories.map((c) => (
          <li key={c.label} className="flex flex-col items-center gap-1.5">
            <Image src={c.image} alt="" sizes="3rem" className="size-11 rounded-full object-cover md:size-12" />
            <span className="text-[0.7rem] font-medium text-ink">{c.label}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-4 grid grid-cols-2 gap-2.5">
        {searchResults.map((p) => (
          <li key={p.name}>
            <Image src={p.image} alt="" sizes="8rem" className="aspect-square w-full rounded-xl object-cover" />
            <p className="mt-2 line-clamp-2 text-[0.7rem] leading-snug text-ink">{p.name}</p>
            <p className="mt-1 text-sm font-bold text-ink">{p.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductFloat() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-3 w-[40%] rounded-2xl bg-white p-2 shadow-[0_18px_40px_-14px_rgba(17,17,40,0.35)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-2"
      >
        <Image src={conjuntoNike} alt="" sizes="10rem" className="aspect-square w-full rounded-xl object-cover" />
        <p className="mt-2 px-1 text-[0.7rem] text-muted">Conjunto da Nike</p>
        <p className="px-1 pb-1 font-display text-xs">25.000 Kz</p>
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-14 right-3 w-[44%] rounded-2xl bg-white p-2 shadow-[0_18px_40px_-14px_rgba(17,17,40,0.35)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-3"
      >
        <Image src={sapatoXadrez} alt="" sizes="10rem" className="aspect-square w-full rounded-xl object-cover" />
        <p className="mt-2 px-1 text-[0.7rem] text-muted">Sapato social xadrez</p>
        <p className="px-1 pb-1 font-display text-xs">32.000 Kz</p>
      </div>
    </>
  );
}

const screens: {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  textTop?: boolean;
  float?: ComponentType;
}[] = [
  {
    title: "Login",
    text: "Entra com o teu número de telefone ou com a conta Google, em segundos.",
    image: login,
    alt: "Ecrã de login da aplicação",
    float: LoginFloat,
  },
  {
    title: "Produtos",
    text: "Descobre novidades e promoções por categoria, logo no ecrã inicial.",
    image: produtos,
    alt: "Ecrã inicial com produtos",
    float: ProductFloat,
    textTop: true,
  },
  {
    title: "Pesquisa",
    text: "Escreve o que procuras e filtra por categoria até encontrares o produto certo.",
    image: pesquisa,
    alt: "Ecrã de pesquisa de calçado",
    float: SearchFloat,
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
                {s.float && <s.float />}
              </div>
              {!s.textTop && text}
            </li>
          );
        })}
      </Reveal>
    </section>
  );
}
