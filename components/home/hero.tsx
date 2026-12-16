import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Cell, Cells } from '@/components/grid/cells'
import { Label } from '@/components/grid/label'
import { ButtonLink } from '@/components/grid/links'
import type { CaseStudy } from '@/lib/cms'

const step = (index: number) => ({ '--i': index }) as CSSProperties

const facts = [
  { label: 'Founded', value: '2014' },
  { label: 'Based in', value: 'Mumbai, India' },
  { label: 'We build', value: 'Web, mobile, and business software' },
  { label: 'How we work', value: 'Direct collaboration. Clear ownership.' },
]

export function Hero({ work }: { work: CaseStudy[] }) {
  return (
    <section className="border-b">
      <div className="grid lg:grid-cols-4">
        <div className="px-6 py-14 lg:col-span-3 lg:border-r lg:px-8 lg:py-24">
          <Label className="rise text-muted-foreground">
            Software built around your business
          </Label>
          <h1
            className="display rise mt-8 text-balance text-[clamp(2.75rem,6.4vw,6rem)]"
            style={step(1)}
          >
            Software that makes your business{' '}
            <span className="relative inline-block whitespace-nowrap">
              <span
                aria-hidden="true"
                className="rule-in absolute inset-x-[-0.06em] bottom-[0.02em] top-[0.08em] bg-accent"
                style={step(6)}
              />
              <span className="relative">work better.</span>
            </span>
          </h1>
          <p
            className="rise mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed"
            style={step(2)}
          >
            We build and improve web, mobile, and business software that helps
            your people get more done. From the first idea to ongoing support,
            our team works closely with yours.
          </p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={step(3)}>
            <ButtonLink href="/request-a-quote" icon="up-right">
              Start a project
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="outline">
              View our work
            </ButtonLink>
          </div>
        </div>

        <div className="rise flex flex-col border-t lg:border-t-0" style={step(4)}>
          <div className="border-b p-6 lg:p-8">
            <Label as="h2" className="text-muted-foreground">
              See what we build
            </Label>
            <p className="mt-4 text-pretty leading-relaxed">
              We help laboratories coordinate their work, make currency exchange
              easier, and bring research information online.
            </p>
          </div>
          <ul className="flex flex-1 flex-col">
            {work.map((study) => (
              <li key={study.slug} className="flex flex-1 border-b last:border-b-0">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="cell-link flex flex-1 items-center justify-between gap-4 px-6 py-5 lg:px-8"
                >
                  <span className="flex flex-col gap-1.5">
                    <span className="label-mono text-muted-foreground">
                      {study.data.sector}
                    </span>
                    <span className="text-pretty font-semibold leading-snug">
                      {study.data.cardTitle ?? study.data.title}
                    </span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rise border-t" style={step(5)}>
        <Cells cols={4} as="dl">
          {facts.map((fact) => (
            <Cell key={fact.label} className="gap-2 lg:py-6">
              <dt className="label-mono text-muted-foreground">{fact.label}</dt>
              <dd className="text-pretty text-lg font-semibold leading-snug">
                {fact.value}
              </dd>
            </Cell>
          ))}
        </Cells>
      </div>
    </section>
  )
}
