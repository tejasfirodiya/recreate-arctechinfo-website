import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { CtaBand } from '@/components/grid/cta-band'
import { Label } from '@/components/grid/label'
import { PageHero } from '@/components/grid/page-hero'
import { getCaseStudies } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Software Development Case Studies',
  description:
    'See how Arctech Info helps people exchange currency, coordinate laboratory work, find research information, and improve business reporting.',
}

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies()

  return (
    <>
      <PageHero
        label="Our work"
        title="Software that helps people get things done."
        lede="See how we help people exchange currency, coordinate laboratory work, find research information, and get more from their business reports."
      />

      <ul className="border-b">
        {studies.map((study) => (
          <li key={study.slug} className="border-b last:border-b-0">
            <Link
              href={`/case-studies/${study.slug}`}
              className="cell-link grid lg:grid-cols-4"
            >
              <div className="flex flex-col gap-3 px-6 pt-6 lg:border-r lg:p-8">
                <Label>{study.data.sector}</Label>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {study.data.focus}
                </p>
              </div>
              <div className="grid md:grid-cols-3 lg:col-span-3">
                <div className="px-6 pb-2 pt-4 md:col-span-2 md:p-6 lg:p-8">
                  <h2 className="display text-balance text-2xl md:text-4xl">
                    {study.data.cardTitle ?? study.data.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                    {study.data.summary}
                  </p>
                </div>
                <div className="flex items-end justify-between gap-4 p-6 font-semibold md:border-l lg:p-8">
                  Read the case study
                  <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <CtaBand
        title="Have a similar challenge?"
        text="Tell us what you want to build or improve. We’ll help you find a clear, practical way forward."
      />
    </>
  )
}
