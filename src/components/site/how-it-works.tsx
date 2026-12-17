import Image from "next/image";

import howWorks from "../../../public/images/how-works.png";
import { Reveal, ScrollSteps, SplitReveal } from "@/components/motion/reveal";

type Step = { title: string; text: string };

const steps: Step[] = [
  {
    title: "Pesquisa o produto",
    text: "Procura por nome ou explora as categorias — mulher, homem, calçado, crianças e casa — e filtra por tamanho, cor e preço.",
  },
  {
    title: "Adiciona ao carrinho",
    text: "Escolhe a cor e o tamanho certos, guarda os favoritos e junta tudo num só carrinho, mesmo de lojas diferentes.",
  },
  {
    title: "Confirma o pedido",
    text: "Indica a morada de entrega e confirma. Não pagas nada agora: o pagamento é feito em dinheiro, no momento da entrega.",
  },
  {
    title: "Recebe em casa",
    text: "Acompanha o estado do pedido no histórico e recebe-o em até 24 horas. Só pagas quando o produto chega às tuas mãos.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-16 md:py-24">
      <div className="site-container grid items-center gap-14 lg:grid-cols-2 lg:items-end">
        <div>
          <SplitReveal className="max-w-lg font-display text-3xl leading-tight md:text-[2.4rem]">
            Como funciona o nosso fluxo de pedido
          </SplitReveal>
          <Reveal as="p" className="mt-5 max-w-xl text-sm leading-7 text-muted md:text-base">
            Do primeiro toque até à tua porta em quatro passos simples. Sem filas, sem trânsito e
            sem complicações.
          </Reveal>

          <ScrollSteps className="mt-10">
          <Reveal as="ol" group className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step group">
                <span className="step-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="step-body rounded-2xl p-4 group-last:pb-0 md:p-5 md:group-last:pb-0">
                  <h3 className="font-display text-base">
                    <span className="sr-only">Passo {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
          </ScrollSteps>
        </div>

        {/* foto com fundo, cantos arredondados, alinhada em baixo com o último passo */}
        <Reveal className="relative overflow-hidden rounded-3xl">
          <Image
            src={howWorks}
            alt="Cliente sorridente num centro comercial, com sacos de compras e a aplicação aberta no telemóvel"
            sizes="(min-width: 1024px) 40rem, 100vw"
            className="h-auto w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
