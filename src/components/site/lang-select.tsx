"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

import type { Lang } from "@/lib/privacy-content";
import { cn } from "@/lib/utils";

/* ---------- idioma guardado no navegador (inglês por defeito) ---------- */

const KEY = "hyhe-lang";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

const getSnapshot = (): Lang => (localStorage.getItem(KEY) === "pt" ? "pt" : "en");
const getServerSnapshot = (): Lang => "en";

export function useLang() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // mantém o atributo lang do <html> certo para leitores de ecrã e tradutores
  useEffect(() => {
    const html = document.documentElement;
    const before = html.lang;
    html.lang = lang;
    return () => {
      html.lang = before;
    };
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem(KEY, l);
    listeners.forEach((f) => f());
  };

  return [lang, setLang] as const;
}

/* ---------- bandeiras ---------- */

function FlagUK({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <clipPath id={`${id}s`}>
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id={`${id}t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath={`url(#${id}s)`}>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath={`url(#${id}t)`}
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

/* Angola: vermelho e preto com a meia roda dentada, a catana e a estrela (simplificadas) */
function FlagAO({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <rect width="60" height="15" fill="#CC092F" />
      <rect y="15" width="60" height="15" fill="#000" />
      <g fill="none" stroke="#FFCB00" strokeWidth="2">
        <path d="M23.5,19.5 A7.5,7.5 0 1 1 36.5,19.5" strokeDasharray="2.2 1.2" />
        <path d="M24,22 L35,10.5" strokeLinecap="round" />
      </g>
      <path
        fill="#FFCB00"
        d="M30,11.6 l0.95,2.9 h3.05 l-2.45,1.8 0.95,2.9 -2.5,-1.8 -2.5,1.8 0.95,-2.9 -2.45,-1.8 h3.05 z"
      />
    </svg>
  );
}

const options: { value: Lang; code: string; name: string; Flag: typeof FlagUK }[] = [
  { value: "en", code: "EN", name: "English", Flag: FlagUK },
  { value: "pt", code: "PT", name: "Português", Flag: FlagAO },
];

/* ---------- seletor ---------- */

export function LangSelect({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const current = options.find((o) => o.value === lang) ?? options[0];

  // fecha ao clicar fora ou com Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Language: ${current.name}`}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-2 rounded-full border border-white/20 px-3 text-sm font-semibold text-white transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <current.Flag className="h-3.5 w-[1.4rem] rounded-[3px]" />
        <span>{current.code}</span>
        <svg
          viewBox="0 0 12 12"
          className={cn("size-3 transition-transform duration-300", open && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <ul
        id={menuId}
        role="menu"
        className={cn(
          "absolute right-0 top-full z-30 mt-2 w-44 origin-top-right rounded-2xl bg-white p-1.5 text-ink shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] transition-[opacity,scale] duration-200",
          open ? "scale-100 opacity-100" : "pointer-events-none invisible scale-95 opacity-0",
        )}
      >
        {options.map((o) => (
          <li key={o.value} role="none">
            <button
              type="button"
              role="menuitemradio"
              aria-checked={o.value === lang}
              lang={o.value}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-brand-soft"
            >
              <o.Flag className="h-3.5 w-[1.4rem] shrink-0 rounded-[3px] ring-1 ring-black/10" />
              <span className="flex-1">{o.name}</span>
              {o.value === lang && (
                <svg viewBox="0 0 16 16" className="size-4 text-brand" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
