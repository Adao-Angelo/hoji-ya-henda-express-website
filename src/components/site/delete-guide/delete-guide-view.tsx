"use client";

import Link from "next/link";

import { Reveal, SplitReveal } from "@/components/motion/reveal";
import { Header } from "@/components/site/header";
import { LangSelect, useLang } from "@/components/site/lang-select";
import { guide } from "@/lib/delete-account-content";
import { CONTACT_EMAIL, type Lang } from "@/lib/privacy-content";

export function DeleteGuideView() {
  const [lang, setLang] = useLang();
  const t = guide[lang];

  return (
    <>
      <Header
        base="/"
        nav={t.nav}
        cta={t.cta}
        actions={<LangSelect lang={lang} onChange={setLang} />}
      />
      {/* key: ao trocar de idioma tudo volta a montar (o SplitText mexe no DOM) */}
      <GuideBody key={lang} lang={lang} />
    </>
  );
}

function GuideBody({ lang }: { lang: Lang }) {
  const t = guide[lang];
  return (
    <main lang={lang}>
      {/* topo escuro, igual ao hero da página inicial */}
      <section className="bg-lines relative overflow-hidden pt-20 text-white">
        <div className="site-container pb-16 pt-16 md:pb-24 md:pt-24">
          <Reveal onLoad delay={0.1}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">{t.eyebrow}</p>
          </Reveal>
          <SplitReveal
            as="h1"
            onLoad
            delay={0.2}
            className="mt-5 max-w-3xl font-display text-[2.1rem] leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            {t.title}
          </SplitReveal>
          <Reveal as="p" onLoad delay={0.45} className="mt-6 max-w-xl text-sm leading-7 text-white/85 md:text-base">
            {t.intro}
          </Reveal>
          <Reveal onLoad delay={0.6} className="mt-8">
            <p className="inline-flex rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 md:text-sm">
              {t.badge}
            </p>
          </Reveal>
        </div>
      </section>

      <div className="site-container py-14 md:py-20">
        <TextGuide lang={lang} />

        <HelpCard lang={lang} />
      </div>
    </main>
  );
}

/* ---------- versão só em texto ---------- */

function TextGuide({ lang }: { lang: Lang }) {
  const t = guide[lang];
  return (
    <article className="mx-auto max-w-3xl">
      {t.textSections.map((s) => (
        <Reveal as="section" key={s.title} className="border-b border-border py-10 first:pt-0">
          <h2 className="font-display text-xl md:text-2xl">{s.title}</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-muted md:text-[0.95rem]">
            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {s.list &&
              (s.ordered ? (
                <ol className="space-y-4">
                  {s.list.map((item, i) => (
                    <li key={item} className="flex items-start gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-display text-[0.65rem] text-white">
                        {i + 1}
                      </span>
                      <span className="pt-0.5 text-ink">{item}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="space-y-2">
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ))}
          </div>
        </Reveal>
      ))}
    </article>
  );
}

/* ---------- ajuda por email (aparece nas duas abas) ---------- */

function HelpCard({ lang }: { lang: Lang }) {
  const t = guide[lang];
  return (
    <Reveal className="mx-auto mt-16 max-w-3xl rounded-3xl bg-ink p-8 text-white md:mt-24 md:p-10">
      <h2 className="font-display text-xl md:text-2xl">{t.helpTitle}</h2>
      <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 md:text-base">{t.helpText}</p>
      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="break-all font-semibold transition-colors hover:text-white/75"
        >
          {CONTACT_EMAIL}
        </a>
        <Link href="/privacy-policy" className="text-sm text-white/70 underline-offset-4 hover:text-white hover:underline">
          {t.privacyLink} →
        </Link>
      </div>
    </Reveal>
  );
}
