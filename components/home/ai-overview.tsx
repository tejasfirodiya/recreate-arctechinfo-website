import { Callout } from '@/components/grid/callout'
import { Cells } from '@/components/grid/cells'
import { Section } from '@/components/grid/section'
import { TextCell } from '@/components/grid/text-cell'

const uses = [
  {
    title: 'Plan with a clearer picture',
    text: 'Use AI to explore requirements, understand existing software, and compare practical options.',
  },
  {
    title: 'Make faster progress',
    text: 'Help engineers develop features, investigate issues, and reduce repetitive work.',
  },
  {
    title: 'Keep quality in focus',
    text: 'Combine AI support with engineer reviews, automated tests, and security checks.',
  },
]

export function AiOverview() {
  return (
    <Section
      tone="ink"
      label="Skilled teams. Effective AI."
      title="Experienced people. AI that helps them deliver more."
      lede={
        <>
          <p>
            Our technical teams are trained to use AI effectively in planning,
            development, testing, and review. With tools such as Codex and
            Claude Code, they can explore ideas, solve problems, and build
            modern solutions faster.
          </p>
          <p>
            Experienced engineers guide the work and check the results. Careful
            review, testing, and security checks help us deliver higher-quality
            software while keeping people accountable for every release.
          </p>
        </>
      }
      action={{ href: '/ai-capabilities', label: 'See how we use AI' }}
    >
      <Cells cols={3}>
        {uses.map((use) => (
          <TextCell key={use.title} title={use.title}>
            <p>{use.text}</p>
          </TextCell>
        ))}
      </Cells>
      <Callout
        label="AI training for your in-house team"
        title="Build AI skills while building something real."
        text="Give your developers hands-on AI training and coaching through a live project. We guide planning, development, testing, and review, with quarterly or half-yearly refresh sessions to keep skills current."
        href="/ai-training"
        linkLabel="Explore AI training & coaching"
      />
    </Section>
  )
}
