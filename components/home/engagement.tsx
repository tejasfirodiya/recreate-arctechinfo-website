import { Rows } from '@/components/grid/rows'
import { Section } from '@/components/grid/section'

const models = [
  {
    title: 'End-to-end delivery',
    detail:
      'Work with one team to plan, design, build, test, and launch your software.',
  },
  {
    title: 'Technology teams',
    detail:
      'Add experienced people who work alongside your team on the projects that matter most.',
  },
  {
    title: 'Ongoing support',
    detail:
      'Keep your software running well with help to resolve issues, add features, and plan improvements.',
  },
]

export function Engagement() {
  return (
    <Section
      tone="muted"
      label="How we engage"
      title="Choose the support you need."
    >
      <Rows items={models} />
    </Section>
  )
}
