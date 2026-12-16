import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { Label } from './label'

export function CtaBand({
  label = 'Next step',
  title = 'What should your software make possible next?',
  text = 'Tell us what you want to build or improve. We’ll help you find a clear, practical way forward.',
}: {
  label?: string
  title?: string
  text?: string
}) {
  return (
    <section className="tone-ink bg-background text-foreground">
      <div className="grid lg:grid-cols-4">
        <div className="px-6 py-14 lg:col-span-3 lg:border-r lg:px-8 lg:py-24">
          <Label className="text-muted-foreground">{label}</Label>
          <h2 className="display mt-8 max-w-4xl text-balance text-4xl md:text-6xl">
            {title}
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {text}
          </p>
        </div>
        <div className="flex flex-col border-t lg:border-t-0">
          <Link
            href="/request-a-quote"
            className="tone-signal cell-link flex min-h-32 flex-1 items-end justify-between gap-4 bg-background p-6 text-2xl font-semibold text-foreground lg:p-8"
          >
            Start a project
            <ArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
          </Link>
          <Link
            href="/contact-us"
            className="cell-link flex min-h-32 flex-1 items-end justify-between gap-4 border-t p-6 text-2xl font-semibold lg:p-8"
          >
            Contact our team
            <ArrowRight aria-hidden="true" className="size-6 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  )
}
