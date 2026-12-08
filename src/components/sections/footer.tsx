import { ArrowUp } from 'lucide-react'
import { InstagramIcon } from '@/components/icons'
import { Logo } from '@/components/logo'
import { useLanguage } from '@/i18n/language'
import { EMAIL, INSTAGRAM, PHONES, whatsappUrl } from '@/lib/contact'
import { legalPath } from '@/lib/legal'
import { langPath } from '@/lib/site'

export function Footer() {
  const { t, lang } = useLanguage()
  // Rutas absolutas a la portada para que el menú funcione también desde las páginas legales
  const home = langPath(lang)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-paper">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm font-heading text-xl font-semibold tracking-tight text-ink">{t.footer.tagline}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t.footer.line}</p>
        </div>
        <nav aria-label={t.nav.menu}>
          <ul className="space-y-2.5 text-sm">
            {[
              [`${home}#antes-despues`, t.nav.work],
              [`${home}#servicios`, t.nav.services],
              [`${home}#nosotros`, t.nav.about],
              [`${home}#zona`, t.nav.area],
              [`${home}#contacto`, t.nav.contact],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-ink/70 transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2.5 text-sm">
          <li>
            <a href={whatsappUrl('es')} target="_blank" rel="noopener noreferrer" className="text-ink/70 hover:text-ink">
              🇪🇸 {PHONES.es.display}
            </a>
          </li>
          <li>
            <a href={whatsappUrl('en')} target="_blank" rel="noopener noreferrer" className="text-ink/70 hover:text-ink">
              🇬🇧 {PHONES.en.display}
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className="text-ink/70 hover:text-ink">
              {EMAIL}
            </a>
          </li>
          <li>
            <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ink/70 hover:text-ink">
              <InstagramIcon className="size-4" />
              {INSTAGRAM.handle}
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-xs text-muted-foreground">
          {/* El año del HTML prerenderizado puede quedar atrás del cliente en Año Nuevo */}
          <p suppressHydrationWarning>
            © {year} G&amp;C Pinturas. {t.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:mr-auto">
            {([
              ['aviso-legal', t.footer.legal.notice],
              ['politica-privacidad', t.footer.legal.privacy],
              ['politica-cookies', t.footer.legal.cookies],
            ] as const).map(([slug, label]) => (
              <li key={slug}>
                <a href={legalPath(slug)} className="hover:text-ink hover:underline underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#inicio" className="inline-flex items-center gap-1.5 font-medium hover:text-ink">
            {t.footer.backToTop}
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
