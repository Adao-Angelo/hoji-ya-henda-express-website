import { CountUp, Reveal } from "@/components/motion/reveal";

const stats = [
  {
    value: 20,
    prefix: "+",
    suffix: "",
    title: "Download do aplicativo",
    text: "Cada vez mais pessoas compram sem sair de casa com o Hoji Ya Henda Express.",
  },
  {
    value: 100,
    prefix: "+",
    suffix: "",
    title: "Produtos cadastrados",
    text: "Roupa, calçado e acessórios para mulher, homem, crianças e casa.",
  },
  {
    value: 98,
    prefix: "",
    suffix: "%",
    title: "Satisfação do Usuário",
    text: "Clientes que recebem o que pediram, no prazo e sem surpresas.",
  },
];

export function Stats() {
  // espaço em cima igual ao espaço até à secção seguinte (Benefícios)
  return (
    <section className="pt-16 md:pt-24">
      <Reveal as="ul" group className="site-container grid gap-12 text-center md:grid-cols-3 md:gap-8">
        {stats.map((s) => (
          <li key={s.title}>
            <p className="font-display text-4xl tabular-nums md:text-[2.75rem]">
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <h2 className="mt-4 font-display text-base md:text-lg">{s.title}</h2>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {s.text}
            </p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
