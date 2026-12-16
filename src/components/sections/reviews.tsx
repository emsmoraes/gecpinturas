import { ArrowRight, Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/i18n/language'

export function Reviews() {
  const { t } = useLanguage()
  // Solo reseñas reales: las vacías de translations.ts no se pintan
  const reviews = t.reviews.items.filter(review => review.quote.trim())
  if (!reviews.length) return null

  return (
    <section id="opiniones" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={t.reviews.eyebrow} title={t.reviews.title} align="center" />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <li
              key={review.quote.slice(0, 24)}
              data-reveal
              style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
            >
              <figure className="flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-ink/5">
                <p role="img" aria-label={t.reviews.rating} className="flex gap-1 text-brand">
                  {Array.from({ length: 5 }, (_, star) => (
                    <Star key={star} className="size-5" fill="currentColor" strokeWidth={0} />
                  ))}
                </p>
                {/* Las reseñas se muestran tal cual las escribieron los clientes, en español */}
                <blockquote lang="es" className="mt-5 flex-1 text-lg leading-relaxed text-ink/80">“{review.quote}”</blockquote>
                {review.name && (
                  <figcaption className="mt-6 text-sm">
                    <span className="font-semibold text-ink">{review.name}</span>
                    {review.town && <span className="text-muted-foreground"> · {review.town}</span>}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-12 flex justify-center">
          <Button variant="brand" size="xl" className="h-auto min-h-14 py-3 text-center whitespace-normal px-7 text-base" nativeButton={false} render={<a href="#contacto" />}>
            {t.contact.fast}
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
