import Image from "next/image";

import payment from "../../../public/images/payment.png";
import conjuntoNike from "../../../public/images/produtos/conjunto-nike-preto.webp";
import sandaliaSalto from "../../../public/images/produtos/sandalia-salto-preta.webp";
import sapatoXadrez from "../../../public/images/produtos/sapato-social-xadrez.webp";
import tenisAirForce from "../../../public/images/produtos/tenis-air-force-branco.webp";
import tenisNikeRosa from "../../../public/images/produtos/tenis-nike-rosa.webp";
import vestidoVerde from "../../../public/images/produtos/vestido-verde-agua.webp";
import { Reveal, SplitReveal } from "@/components/motion/reveal";

const faqs = [
  {
    q: "O que devo fazer para eliminar a minha conta?",
    a: "Abre o aplicativo e entra em Perfil. Toca em Eliminar conta, seleciona o motivo e confirma. A tua conta e os teus dados deixam de estar disponíveis.",
  },
  {
    q: "Como acompanho o meu pedido?",
    a: "Vai ao ecrã Histórico no aplicativo e toca no pedido. Lá vês o estado atualizado, desde a confirmação até à entrega.",
  },
  {
    q: "Quais são os métodos de pagamento?",
    a: "Por agora aceitamos apenas dinheiro, pago em mão no momento em que o produto é entregue. Assim só pagas depois de receberes a tua encomenda.",
  },
  {
    q: "Quanto tempo demora a entrega?",
    a: "A entrega demora no máximo 24 horas. O prazo exato depende do tipo de produto e da tua localização.",
  },
  {
    q: "Posso devolver um produto?",
    a: "Para pedir uma devolução, liga para o nosso call center. Cada pedido é analisado e, dependendo do produto e do seu estado, a devolução pode não ser aceite.",
  },
];

/* produtos do carrossel — fotos em public/images/produtos/ */
const products = [
  { name: "Conjunto Nike Tech", price: "25.000 Kz", image: conjuntoNike },
  { name: "Vestido de linho verde-água", price: "18.500 Kz", image: vestidoVerde },
  { name: "Sapato social xadrez", price: "32.000 Kz", image: sapatoXadrez },
  { name: "Sandália de salto preta", price: "22.000 Kz", image: sandaliaSalto },
  { name: "Ténis Nike rosa", price: "27.500 Kz", image: tenisNikeRosa },
  { name: "Ténis Air Force branco", price: "35.000 Kz", image: tenisAirForce },
];

export function Faq() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="site-container grid items-start gap-14 lg:grid-cols-2">
        {/* lado esquerdo: método de pagamento + produtos */}
        <Reveal className="relative mx-auto w-full min-w-0 max-w-xl">
          <div className="absolute left-0 top-0 h-[17rem] w-[58%] rounded-2xl bg-brand-soft" />
          <Image
            src={payment}
            alt="Ecrã de escolha do método de pagamento"
            sizes="(min-width: 1024px) 26rem, 80vw"
            className="relative ml-[8%] h-auto w-[84%]"
          />

          <div className="relative -mt-4">
            <div className="absolute bottom-0 left-[38%] right-0 top-6 rounded-2xl bg-brand-soft" />
            <ul className="no-scrollbar relative flex snap-x gap-3 overflow-x-auto pb-12 pl-2 pt-2">
              {products.map((p) => (
                <li
                  key={p.name}
                  className="group w-[13rem] flex-none snap-start rounded-xl bg-white p-1 shadow-[0_0_0_1px_var(--hair),0_10px_30px_-20px_rgba(0,0,0,0.3)]"
                >
                  <div className="overflow-hidden rounded-lg">
                    <Image
                      src={p.image}
                      alt={p.name}
                      sizes="13rem"
                      className="aspect-[200/170] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 truncate px-1 text-sm">{p.name}</p>
                  <p className="px-1 pb-2 pt-1 text-sm font-bold">{p.price}</p>
                </li>
              ))}
            </ul>
            <div className="absolute bottom-4 left-[38%] right-0 flex justify-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-7 rounded-full bg-brand" />
              {[0, 1, 2, 3].map((d) => (
                <span key={d} className="size-1.5 rounded-full bg-brand/40" />
              ))}
            </div>
          </div>
        </Reveal>

        {/* lado direito: perguntas */}
        <div>
          <SplitReveal className="font-display text-3xl leading-tight md:text-[2.4rem]">
            Tenho uma duvida sobre o Hoji ya Henda Express
          </SplitReveal>

          <Reveal group className="mt-10">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                name="faq"
                open={i === 1}
                className="faq-item border-b border-black/10"
              >
                <summary className="flex items-center justify-between gap-6 py-7 font-display text-sm md:text-base">
                  {f.q}
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p className="pb-7 pr-8 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
