import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

import logo from "../../../public/images/logo.svg";

export type NavItem = { label: string; href: string };

const defaultNav: NavItem[] = [
  { label: "Home", href: "#" },
  { label: "Sobre", href: "#beneficios" },
  { label: "Soluções", href: "#como-funciona" },
  { label: "Expansão", href: "#estilos" },
];

type HeaderProps = {
  /** prefixo dos links de secção: "" na página inicial, "/" nas outras páginas */
  base?: string;
  nav?: NavItem[];
  cta?: string;
  /** conteúdo extra antes do botão (ex.: seletor de idioma) */
  actions?: ReactNode;
};

export function Header({ base = "", nav = defaultNav, cta = "Baixar agora", actions }: HeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 border-b border-white/10">
      <div className="site-container flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="Hoji Ya Henda Express — início">
          <Image
            src={logo}
            alt="Hoji Ya Henda Express"
            className="h-auto w-36 md:w-48"
            loading="eager"
          />
        </Link>

        <div className="flex items-center gap-4 sm:gap-8 lg:gap-12">
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-6 lg:gap-10">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={base + item.href}
                    className="roll text-sm font-semibold text-white/90 transition-colors hover:text-white"
                  >
                    {/* texto rola para cima no hover, como no botão */}
                    <span className="btn-label">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {actions}

          {/* leva à secção "Baixe o aplicativo" */}
          <Button variant="glow" asChild>
            <a href={`${base}#download`}>{cta}</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
