import { ArrowDown } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Label } from './label'

const step = (index: number) => ({ '--i': index }) as CSSProperties

export function PageHero({
  label,
  title,
  lede,
  facts,
  index,
  children,
}: {
  label: string
  title: ReactNode
  lede: ReactNode
  facts?: { label: string; value: string }[]
  index?: { href: string; label: string }[]
  children?: ReactNode
}) {
  const hasAside = Boolean(facts?.length || index?.length)

  return (
    <section className="border-b">
      <div className="grid lg:grid-cols-4">
        <div
          className={cn(
            'px-6 py-14 lg:px-8 lg:py-24',
            hasAside ? 'lg:col-span-3 lg:border-r' : 'lg:col-span-4',
          )}
        >
          <Label className="rise text-muted-foreground">{label}</Label>
          <h1
            className="display rise mt-8 max-w-5xl text-balance text-[clamp(2.5rem,5.6vw,5rem)]"
            style={step(1)}
          >
            {title}
          </h1>
          <p
            className="rise mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed"
            style={step(2)}
          >
            {lede}
          </p>
          {children && (
            <div className="rise mt-10 flex flex-wrap gap-3" style={step(3)}>
              {children}
            </div>
          )}
        </div>

        {facts?.length ? (
          <dl className="rise flex flex-col border-t lg:border-t-0" style={step(3)}>
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-1 flex-col justify-end gap-2 border-b p-6 last:border-b-0 lg:p-8"
              >
                <dt className="label-mono text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="text-pretty text-lg font-semibold leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {index?.length ? (
          <nav
            aria-label="On this page"
            className="rise flex flex-col border-t lg:border-t-0"
            style={step(3)}
          >
            <p className="label-mono border-b p-6 text-muted-foreground lg:px-8">
              On this page
            </p>
            <ul className="flex flex-1 flex-col">
              {index.map((item) => (
                <li key={item.href} className="flex flex-1 border-b last:border-b-0">
                  <a
                    href={item.href}
                    className="cell-link flex flex-1 items-center justify-between gap-4 px-6 py-5 font-semibold lg:px-8"
                  >
                    {item.label}
                    <ArrowDown aria-hidden="true" className="size-4 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  )
}
