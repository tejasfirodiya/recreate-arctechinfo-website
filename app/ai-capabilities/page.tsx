import type { Metadata } from 'next'
import { Callout } from '@/components/grid/callout'
import { Cells } from '@/components/grid/cells'
import { CtaBand } from '@/components/grid/cta-band'
import { PageHero } from '@/components/grid/page-hero'
import { Rows } from '@/components/grid/rows'
import { Section } from '@/components/grid/section'
import { TextCell } from '@/components/grid/text-cell'

export const metadata: Metadata = {
  title: 'Practical AI Engineering & Automation',
  description:
    'Use AI to find information, simplify tasks, and improve software. Arctech Info combines trained engineers, Codex and Claude Code expertise, and careful review.',
}

const uses = [
  {
    title: 'AI-assisted software engineering',
    text: 'Our engineers use Codex and Claude Code to plan changes, develop features, test software, investigate issues, and review code. Experienced people check the work and take responsibility for the results.',
  },
  {
    title: 'Understanding and improving older software',
    text: 'Use AI to understand older .NET, Java, web, and data systems, explain how they work, and help plan improvements in manageable steps.',
  },
  {
    title: 'Knowledge assistants',
    text: 'Help people find answers in approved policies, manuals, project records, and support material, with references to the information used.',
  },
  {
    title: 'Document & data workflows',
    text: 'Use AI to find key details, sort information, compare documents, and prepare summaries, with checks where accuracy matters.',
  },
  {
    title: 'Help with everyday tasks',
    text: 'Connect AI to your business systems to prepare work, route requests, monitor agreed conditions, and help teams complete tasks.',
  },
  {
    title: 'Content, quality & accessibility review',
    text: 'Use AI to help improve writing, usability, accessibility, and software tests, with expert review and repeatable checks.',
  },
]

const startingPoints = [
  {
    title: 'Operations teams',
    text: 'Sort incoming requests, pull out useful details, prepare regular reports, and highlight items that need attention.',
  },
  {
    title: 'Teams with a lot of information',
    text: 'Help people search approved information and get answers with sources, while respecting access permissions.',
  },
  {
    title: 'Product teams',
    text: 'Add useful AI features to existing web, mobile, business, laboratory, analytics, and public-facing applications.',
  },
]

const safeguards = [
  {
    title: 'Answers with evidence',
    detail: 'Use approved sources and show evidence where appropriate.',
  },
  {
    title: 'Human oversight',
    detail: 'Keep important decisions with authorised people.',
  },
  {
    title: 'Respect for your data',
    detail: 'Limit access and use only the information needed for the task.',
  },
  {
    title: 'Practical testing',
    detail:
      'Check accuracy, security, performance, cost, and how the solution handles errors.',
  },
]

const process = [
  {
    title: 'Discover',
    detail:
      'Choose a useful task and agree who it helps, what information it needs, and what success looks like.',
  },
  {
    title: 'Prove',
    detail: 'Build a small working example and test it with realistic tasks.',
  },
  {
    title: 'Integrate',
    detail:
      'Connect the solution to your information and systems, with the right access permissions.',
  },
  {
    title: 'Operate',
    detail:
      'Track quality, performance, and cost as people start using the solution.',
  },
]

export default function AiCapabilitiesPage() {
  return (
    <>
      <PageHero
        label="AI capabilities"
        title="AI that gets useful work done."
        lede="We help teams use AI to find information, reduce repetitive work, and improve software. Our engineers turn useful ideas into solutions that fit your business."
        index={[
          { href: '#uses', label: 'Practical uses' },
          { href: '#start', label: 'Where to start' },
          { href: '#control', label: 'People in control' },
          { href: '#process', label: 'From idea to everyday use' },
        ]}
      />

      <Section
        label="Foundations"
        title="AI works best with the right support."
        lede={
          <p>
            Useful AI needs clear instructions, relevant information, and the
            right connections to your systems. We help you put those pieces
            together, with checks that keep the results reliable and people in
            control.
          </p>
        }
      />

      <Section
        id="uses"
        label="Practical uses"
        title="Practical ways AI can help"
        lede={
          <p>
            We focus on tasks where AI can make a useful difference, with
            people reviewing important decisions.
          </p>
        }
      >
        <Cells cols={3}>
          {uses.map((use) => (
            <TextCell key={use.title} title={use.title}>
              <p>{use.text}</p>
            </TextCell>
          ))}
        </Cells>
      </Section>

      <Section
        id="start"
        tone="muted"
        label="Where to start"
        title="Start with a task worth improving"
      >
        <Cells cols={3}>
          {startingPoints.map((point) => (
            <TextCell key={point.title} title={point.title}>
              <p>{point.text}</p>
            </TextCell>
          ))}
        </Cells>
        <Callout
          label="Hands-on AI training & coaching"
          title="Build your in-house team’s skills through a live project."
          text="Get guidance on planning, development, testing, and review. Keep learning current with quarterly or half-yearly refresh sessions."
          href="/ai-training"
          linkLabel="Explore AI training and coaching"
        />
      </Section>

      <Section
        id="control"
        tone="ink"
        label="Safeguards"
        title="People stay in control."
        lede={
          <p>
            We choose checks that fit the task and its risks, so people can use
            AI with confidence.
          </p>
        }
      >
        <Rows items={safeguards} />
      </Section>

      <Section
        id="process"
        label="Process"
        title="From a useful idea to everyday use"
      >
        <Rows items={process} numbered />
      </Section>

      <CtaBand
        title="Which task should AI help with first?"
        text="Tell us what you want to build or improve. We’ll help you find a clear, practical way forward."
      />
    </>
  )
}
