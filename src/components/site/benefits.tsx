import { Reveal, SplitReveal } from "@/components/motion/reveal";
import type { ReactNode } from "react";

const benefits: {
  title: string;
  text: string;
  tint: string;
  icon: ReactNode;
}[] = [
  {
    title: "Diversidade de produtos",
    text: "Milhares de artigos de várias lojas, organizados por categoria para encontrares tudo depressa.",
    tint: "bg-tint-violet text-icon-violet",
    icon: (
      <path d="M4 9.5 5.2 5h13.6L20 9.5a2.6 2.6 0 0 1-5.3.4 2.6 2.6 0 0 1-5.4 0A2.6 2.6 0 0 1 4 9.5Zm1.5 3.3V19h13v-6.2a4 4 0 0 1-3.5-.6 4 4 0 0 1-6 0 4 4 0 0 1-3.5.6ZM10 15h4v4h-4v-4Z" />
    ),
  },
  {
    title: "Entregas",
    text: "Recebes o teu pedido em casa ou no trabalho em até 24 horas.",
    tint: "bg-tint-amber text-icon-amber",
    icon: (
      <path d="M2 6h12v9h1V9h3.6L22 12.6V17h-1.8a2.5 2.5 0 0 1-4.9 0H9.7a2.5 2.5 0 0 1-4.9 0H2V6Zm14 4.5V13h4l-2.3-2.5H16ZM7.2 18.2a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10.6 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    ),
  },
  {
    title: "Pagamento pos pago",
    text: "Pagas em dinheiro só no momento da entrega, depois de veres o produto.",
    tint: "bg-tint-green text-icon-green",
    icon: (
      <path d="M2 6h20v12H2V6Zm3 2.5A2.5 2.5 0 0 1 4.5 11v2A2.5 2.5 0 0 1 7 15.5h10a2.5 2.5 0 0 1 2.5-2.5v-2A2.5 2.5 0 0 1 17 8.5H7Zm5 6.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    ),
  },
  {
    title: "Compras seguras",
    text: "Acompanhas cada pedido no histórico e tens o call center sempre que precisares.",
    tint: "bg-tint-sky text-icon-sky",
    icon: (
      <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Zm-1.2 13.4-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z" />
    ),
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="py-16 md:py-24">
      <div className="site-container">
        <header className="mx-auto max-w-2xl text-center">
          <SplitReveal className="font-display text-3xl md:text-[2.5rem]">
            Beneficios para si
          </SplitReveal>
          <Reveal as="p" className="mt-6 text-sm leading-7 text-muted">
            Comprar online deve ser simples. Por isso tratamos de tudo, da
            pesquisa à entrega, para só teres de escolher o que gostas.
          </Reveal>
        </header>

        {/* telemóvel: lista de cartões com o ícone à esquerda; a partir de sm: grelha 2 × 2 e depois 4 colunas */}
        <Reveal
          as="ul"
          group
          className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-6"
        >
          {benefits.map((b) => (
            <li
              key={b.title}
              className="group flex items-start gap-4 rounded-2xl  bg-white p-5 transition-[translate,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_24px_50px_-28px_rgba(17,17,40,0.35)] sm:flex-col sm:gap-0 sm:p-6"
            >
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-xl transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 ${b.tint}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {b.icon}
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base sm:mt-8">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:mt-3 sm:max-w-68">
                  {b.text}
                </p>
                {/* linha que cresce no hover, na cor do ícone */}
                <span
                  aria-hidden="true"
                  className={`mt-5 hidden h-0.5 w-8 origin-left scale-x-0 rounded-full bg-current transition-transform duration-500 ease-out group-hover:scale-x-100 sm:block ${b.tint.split(" ")[1]}`}
                />
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
