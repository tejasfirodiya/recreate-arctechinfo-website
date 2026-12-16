import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Cells, LinkCell } from '@/components/grid/cells'
import { Section } from '@/components/grid/section'
import type { CaseStudy } from '@/lib/cms'

function WorkText({ study }: { study: CaseStudy }) {
  return (
    <>
      <p className="label-mono text-muted-foreground">{study.data.sector}</p>
      <h3 className="mt-4 text-balance text-2xl font-semibold leading-tight">
        {study.data.cardTitle ?? study.data.title}
      </h3>
      <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
        {study.data.summary}
      </p>
      <span className="mt-auto flex items-center gap-2 pt-8 font-semibold">
        Read the case study
        <ArrowRight aria-hidden="true" className="size-4" />
      </span>
    </>
  )
}

export function SelectedWork({
  work,
  total,
}: {
  work: CaseStudy[]
  total: number
}) {
  const lead = work.find((study) => study.data.image) ?? work[0]
  const rest = work.filter((study) => study.slug !== lead?.slug)

  return (
    <Section
      label="Selected work"
      title="Practical solutions to everyday challenges."
    >
      {lead && (
        <Link
          href={`/case-studies/${lead.slug}`}
          className="cell-link grid border-b md:grid-cols-3"
        >
          {lead.data.image && (
            <div className="relative aspect-[1280/668] bg-primary md:col-span-2 md:aspect-auto md:min-h-80 md:border-r">
              <Image
                src={lead.data.image}
                alt={lead.data.imageAlt ?? ''}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex flex-col p-6 lg:p-8">
            <WorkText study={lead} />
          </div>
        </Link>
      )}
      <Cells cols={3}>
        {rest.map((study) => (
          <LinkCell key={study.slug} href={`/case-studies/${study.slug}`}>
            <WorkText study={study} />
          </LinkCell>
        ))}
        <LinkCell
          href="/case-studies"
          className="tone-muted justify-between gap-10 bg-background"
        >
          <p className="label-mono text-muted-foreground">
            {`${total} case studies`}
          </p>
          <span className="display flex items-end justify-between gap-4 text-2xl">
            See all case studies
            <ArrowRight aria-hidden="true" className="size-6 shrink-0" />
          </span>
        </LinkCell>
      </Cells>
    </Section>
  )
}
