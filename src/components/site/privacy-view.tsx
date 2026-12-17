"use client";

import { Reveal, SplitReveal } from "@/components/motion/reveal";
import { Header } from "@/components/site/header";
import { LangSelect, useLang } from "@/components/site/lang-select";
import { CONTACT_EMAIL, DEVELOPER, policy, type Lang } from "@/lib/privacy-content";

export function PrivacyView() {
  const [lang, setLang] = useLang();
  const t = policy[lang];

  return (
    <>
      <Header
        base="/"
        nav={t.nav}
        cta={t.cta}
        actions={<LangSelect lang={lang} onChange={setLang} />}
      />
      {/* key: ao trocar de idioma o conteúdo volta a montar e a animar
          (o SplitText mexe no DOM, por isso não deixamos o React atualizar o texto por cima) */}
      <PolicyBody key={lang} lang={lang} />
    </>
  );
}

function PolicyBody({ lang }: { lang: Lang }) {
  const t = policy[lang];
  const anchor = (i: number) => `sec-${i + 1}`;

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
            className="mt-5 font-display text-[2.1rem] leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            {t.title}
          </SplitReveal>
          <Reveal as="p" onLoad delay={0.45} className="mt-6 max-w-xl text-sm leading-7 text-white/85 md:text-base">
            {t.intro}
          </Reveal>
          <Reveal onLoad delay={0.6} className="mt-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 md:text-sm">
              {t.effective}
            </p>
          </Reveal>
        </div>
      </section>

      <div className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-[16rem_1fr] lg:gap-20">
        {/* índice fixo ao lado */}
        <aside className="hidden lg:block">
          <nav aria-label={t.onThisPage} className="sticky top-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{t.onThisPage}</p>
            <ol className="mt-5 space-y-1 border-l border-border">
              {t.sections.map((s, i) => (
                <li key={s.title}>
                  <a
                    href={`#${anchor(i)}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="max-w-3xl">
          {t.sections.map((s, i) => (
            <Reveal
              as="section"
              key={s.title}
              id={anchor(i)}
              className="scroll-mt-8 border-b border-border py-10 first:pt-0 last:border-b-0"
            >
              <h2 className="flex items-baseline gap-4 font-display text-xl md:text-2xl">
                <span className="text-sm text-ink">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-5 space-y-4 pl-0 text-sm leading-7 text-muted md:pl-9 md:text-[0.95rem]">
                {s.blocks.map((b, j) =>
                  "p" in b ? (
                    <p key={j}>{b.p}</p>
                  ) : (
                    <ul key={j} className="space-y-2">
                      {b.ul.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}

                {/* último bloco: contactos */}
                {i === t.sections.length - 1 && (
                  <dl className="mt-6 grid gap-4 rounded-2xl bg-brand-soft p-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                        {t.contactDeveloper}
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">{DEVELOPER}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                        {t.contactEmail}
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className="break-all font-semibold text-ink transition-colors hover:text-brand"
                        >
                          {CONTACT_EMAIL}
                        </a>
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </Reveal>
          ))}
        </article>
      </div>
    </main>
  );
}
