import { Check, Info } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/i18n/language'
import { whatsappUrl } from '@/lib/contact'

export function Express() {
  const { t, lang } = useLanguage()
  const e = t.express

  return (
    <section id="express" className="py-6 sm:py-10">
      <div className="container-page">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand px-5 py-12 text-ink sm:px-10 sm:py-16 lg:px-16"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-24 -z-10 size-[30rem] rounded-full bg-white/25 blur-3xl" />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-7">
              <p className="eyebrow text-ink">
                <span className="h-px w-6 bg-current" />
                {e.eyebrow}
              </p>
              <div className="mt-4 flex items-end gap-5">
                <h2 className="text-[2.15rem] leading-[1.05] font-bold tracking-[-0.03em] sm:text-5xl">{e.title}</h2>
                <p aria-hidden="true" className="hidden shrink-0 text-center font-heading leading-none font-extrabold sm:block">
                  <span className="block text-sm font-semibold tracking-[0.18em] uppercase">{e.badge}</span>
                  <span className="block text-8xl tracking-[-0.06em]">24h</span>
                </p>
              </div>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{e.text}</p>

              <Button
                variant="ink"
                size="xl"
                className="mt-8 h-auto min-h-14 py-3 text-center whitespace-normal px-7 text-base"
                nativeButton={false}
                render={<a href={whatsappUrl(lang, e.whatsappText)} target="_blank" rel="noopener noreferrer" />}
              >
                <WhatsAppIcon className="text-brand" />
                {e.cta}
              </Button>
            </div>

            <div className="min-w-0 rounded-[1.75rem] bg-white p-6 shadow-[0_30px_60px_-30px] shadow-ink/40 sm:p-8 lg:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight">{e.includesTitle}</h3>
              <ul className="mt-5 space-y-3.5">
                {e.includes.map(item => (
                  <li key={item} className="flex items-start gap-3 text-ink/80">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/25 text-brand-deep">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
                <Info className="mt-0.5 size-4 shrink-0" />
                {e.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
