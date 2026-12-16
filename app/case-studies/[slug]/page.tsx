import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { LayerStack } from '@/components/case-studies/layer-stack'
import { Cells } from '@/components/grid/cells'
import { CtaBand } from '@/components/grid/cta-band'
import { PageHero } from '@/components/grid/page-hero'
import { Rows } from '@/components/grid/rows'
import { Section } from '@/components/grid/section'
import { Chips, TextCell } from '@/components/grid/text-cell'
import { getCaseStudies } from '@/lib/cms'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const studies = await getCaseStudies()
  return studies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = (await getCaseStudies()).find((entry) => entry.slug === slug)
  if (!study) return {}

  return {
    title: `${study.data.cardTitle ?? study.data.title} — Case Study`,
    description: study.data.description ?? study.data.summary,
  }
}

function Markdown({ children }: { children?: string }) {
  if (!children) return null
  return <Content markdown={children} className="prose-grid" />
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const studies = await getCaseStudies()
  const position = studies.findIndex((entry) => entry.slug === slug)
  if (position === -1) notFound()

  const study = studies[position]
  const next = studies[(position + 1) % studies.length]
  const { data } = study

  return (
    <>
      <PageHero
        label={`Case study · ${data.sector}`}
        title={data.title}
        lede={data.lede}
        facts={data.facts}
      />

      {data.image && (
        <figure className="border-b">
          <div className="relative aspect-[1280/668] bg-primary">
            <Image
              src={data.image}
              alt={data.imageAlt ?? ''}
              fill
              priority
              sizes="(min-width: 1472px) 1472px, 100vw"
              className="object-cover"
            />
          </div>
          {data.imageCaption && (
            <figcaption className="border-t px-6 py-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
              {data.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {data.sections.map((section) => (
        <Section
          key={section.heading}
          label={section.label}
          title={section.heading}
          lede={<Markdown>{section.body}</Markdown>}
        >
          {section.items.length > 0 && (
            <Cells cols={3}>
              {section.items.map((item) => (
                <TextCell key={item.title} title={item.title}>
                  <p>{item.detail}</p>
                </TextCell>
              ))}
            </Cells>
          )}
        </Section>
      ))}

      {data.architecture && (
        <Section
          tone="muted"
          label="Architecture"
          title={data.architecture.heading}
          lede={<Markdown>{data.architecture.body}</Markdown>}
        >
          {data.architecture.layers.length > 0 && (
            <LayerStack layers={data.architecture.layers} />
          )}
        </Section>
      )}

      {data.results && (
        <Section
          tone="ink"
          label="Results"
          title={data.results.heading}
          lede={<Markdown>{data.results.body}</Markdown>}
        >
          {data.results.outcomes.length > 0 && (
            <Rows items={data.results.outcomes} />
          )}
        </Section>
      )}

      {data.stack.length > 0 && (
        <Section label="Technology">
          <div className="p-6 lg:p-8">
            <Chips items={data.stack} />
          </div>
        </Section>
      )}

      {next && next.slug !== study.slug && (
        <Link
          href={`/case-studies/${next.slug}`}
          className="cell-link grid border-b lg:grid-cols-4"
        >
          <div className="px-6 pt-6 lg:border-r lg:p-8">
            <p className="label-mono text-muted-foreground">Next case study</p>
          </div>
          <div className="flex items-end justify-between gap-6 px-6 pb-6 pt-3 lg:col-span-3 lg:p-8">
            <span className="display text-balance text-2xl md:text-4xl">
              {next.data.cardTitle ?? next.data.title}
            </span>
            <ArrowRight aria-hidden="true" className="size-6 shrink-0" />
          </div>
        </Link>
      )}

      <CtaBand />
    </>
  )
}
