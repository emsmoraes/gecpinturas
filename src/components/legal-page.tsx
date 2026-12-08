import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Footer } from '@/components/sections/footer'
import { useLanguage } from '@/i18n/language'
import { LEGAL_PAGES, LEGAL_UPDATED, type LegalSlug } from '@/lib/legal'
import { langPath } from '@/lib/site'

/** Página legal estática (aviso legal, privacidad, cookies), siempre en español. */
export function LegalPage({ slug }: { slug: LegalSlug }) {
  const { t, lang } = useLanguage()
  const page = LEGAL_PAGES[slug]

  return (
    <>
      <header id="inicio" className="border-b border-border bg-paper">
        <div className="container-page flex h-[4.25rem] items-center justify-between gap-4">
          <a href={langPath(lang)} aria-label={`G&C Pinturas · ${t.nav.home}`} className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <Logo />
          </a>
          <a href={langPath(lang)} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 hover:text-ink">
            <ArrowLeft className="size-4" />
            {t.footer.back}
          </a>
        </div>
      </header>

      <main lang="es" className="container-page py-14 sm:py-20">
        <article className="max-w-3xl">
          <p className="eyebrow">
            <span className="h-px w-6 bg-current" />
            G&amp;C Pinturas
          </p>
          <h1 className="mt-4 text-[2.4rem] leading-[1.05] font-bold tracking-[-0.035em] text-ink sm:text-5xl">{page.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">Última actualización: {LEGAL_UPDATED}</p>

          {page.sections.map(section => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{section.heading}</h2>
              {section.body.map((block, i) =>
                typeof block === 'string' ? (
                  <p key={i} className="mt-3 leading-relaxed text-ink/75">
                    {block}
                  </p>
                ) : (
                  <ul key={i} className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink/75 marker:text-brand-deep">
                    {block.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </article>
      </main>

      <Footer />
    </>
  )
}
