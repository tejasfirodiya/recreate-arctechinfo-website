import { ArrowRight } from 'lucide-react'
import { Cell, Cells, LinkCell } from '@/components/grid/cells'
import { Section } from '@/components/grid/section'

const technologies = [
  'AI-assisted engineering',
  '.NET & ASP.NET Core',
  'Angular',
  'React & TypeScript',
  'Blazor',
  '.NET MAUI',
  'Java modernization',
  'Microsoft Azure',
  'SQL Server',
  'Power BI',
  'APIs & system integration',
  'Hardware integration',
  'DevOps & automated testing',
]

export function Technology() {
  return (
    <Section
      label="Technology"
      title="The right technology for your goals."
      lede={
        <p>
          We choose tools that suit your users, budget, and plans for growth.
          Our experience covers business applications, data, cloud services,
          connected devices, and practical uses of AI.
        </p>
      }
    >
      <Cells cols={3} as="ul">
        {technologies.map((technology) => (
          <Cell
            key={technology}
            as="li"
            className="flex-row items-center gap-3 py-5 font-mono text-[0.9375rem] lg:py-5"
          >
            <span aria-hidden="true" className="size-1.5 shrink-0 bg-mark" suppressHydrationWarning={true} />
            <span suppressHydrationWarning={true}>{technology}</span>
          </Cell>
        ))}
        <li className="flex md:col-span-1 lg:col-span-2">
          <LinkCell
            href="/our-expertise"
            className="flex-1 flex-row items-center justify-between gap-4 py-5 font-semibold lg:py-5"
          >
            <span suppressHydrationWarning={true}>Explore our expertise</span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </LinkCell>
        </li>
      </Cells>
    </Section>
  )
}
