import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Label } from './label'

/** The one place the brand orange fills a whole row. Use it once per page at most. */
export function Callout({
  label,
  title,
  text,
  href,
  linkLabel,
}: {
  label: string
  title: string
  text: string
  href: string
  linkLabel: string
}) {
  return (
    <div className="tone-signal border-t bg-background text-foreground">
      <div className="grid md:grid-cols-3">
        <div className="p-6 md:col-span-2 lg:p-8">
          <Label>{label}</Label>
          <h3 className="display mt-5 text-balance text-2xl md:text-3xl">
            {title}
          </h3>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            {text}
          </p>
        </div>
        <Link
          href={href}
          className="cell-link flex items-end justify-between gap-4 border-t p-6 text-lg font-semibold md:border-l md:border-t-0 lg:p-8"
        >
          {linkLabel}
          <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
        </Link>
      </div>
    </div>
  )
}
