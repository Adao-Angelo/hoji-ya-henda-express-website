import Image from "next/image";

import { FooterName } from "@/components/motion/reveal";
import type { ReactNode } from "react";

import logo from "../../../public/images/logo.svg";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Navegação",
    links: [
      { label: "Home", href: "#" },
      { label: "Sobre", href: "#beneficios" },
      { label: "Soluções", href: "#como-funciona" },
      { label: "Expansão", href: "#estilos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Equipa", href: "#" },
      { label: "Contactos", href: "#" },
    ],
  },
  {
    title: "Ajuda",
    links: [
      { label: "Perguntas frequentes", href: "#faq" },
      { label: "Como funciona", href: "#como-funciona" },
      { label: "Pagamentos", href: "#faq" },
      { label: "Baixar a app", href: "#download" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacidade", href: "/privacy-policy" },
      { label: "Eliminar conta", href: "/delete-account" },
      { label: "Termos", href: "#" },
    ],
  },
];

const socials: { label: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    icon: (
      <path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.2 4.2-.2ZM12 2C9.3 2 8.9 2 7.9 2.1 4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.7 2.1 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.1 5.7-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.7-2.1-5.7-5.8-5.8C15.1 2 14.7 2 12 2Z" />
    ),
  },
  {
    label: "Facebook",
    icon: (
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
    ),
  },
  {
    label: "WhatsApp",
    icon: (
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.3-.9 2.1 0 .9.4 1.7.9 2.4 1 1.5 2.3 2.7 4 3.4 1.4.6 2 .6 2.7.5.6-.1 1.5-.6 1.7-1.2.2-.6.2-1 .1-1.2l-.4-.2Z" />
    ),
  },
];

/** `base`: prefixo dos links de secção ("" na página inicial, "/" nas outras páginas) */
export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="relative z-10 mt-auto bg-white">
      <div className="bg-lines bg-lines-plain relative overflow-hidden  text-white [--lines-gap:8.3%] ">
        <div className="site-container pt-14 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            {/* marca */}
            <div>
              <Image
                src={logo}
                alt="Hoji Ya Henda Express"
                className="h-auto w-44"
              />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-on-ink">
                Tudo o que procuras, entregue à tua porta em até 24h. Pagas só
                quando recebes.
              </p>
              <ul className="mt-6 flex gap-4">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href="#"
                      aria-label={s.label}
                      className="block text-on-ink transition-colors hover:text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="size-[1.125rem]"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        {s.icon}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* colunas de links */}
            <nav
              aria-label="Rodapé"
              className="grid grid-cols-2 gap-10 sm:grid-cols-4"
            >
              {columns.map((col) => (
                <div key={col.title}>
                  <h2 className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/45">
                    {col.title}
                  </h2>
                  <ul className="mt-5 space-y-3 text-sm">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href.startsWith("#") ? base + l.href : l.href}
                          className="roll text-white/85 transition-colors hover:text-white"
                        >
                          {/* texto rola para cima no hover, como no menu */}
                          <span className="btn-label">
                            <span>{l.label}</span>
                            <span aria-hidden="true">{l.label}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="mt-14 flex flex-col gap-3 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between md:mt-20">
            <p>© 2026 Hoji Ya Henda Express. Todos os direitos reservados.</p>
            <p>Feito com ♥ em Luanda, Angola</p>
          </div>
        </div>

        {/* nome gigante no fundo, cortado pela borda de baixo */}
        <FooterName className="mt-10 md:mt-16">
          <svg
            viewBox="0 0 1000 70"
            className="block w-full select-none"
            aria-hidden="true"
            focusable="false"
          >
            <text
              x="500"
              y="69"
              textAnchor="middle"
              textLength="984"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              className="font-sans font-semibold"
              fontSize="86"
              letterSpacing="-3"
            >
              Hoji Ya Henda Express
            </text>
          </svg>
        </FooterName>
      </div>
    </footer>
  );
}
