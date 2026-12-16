import type { Metadata } from 'next'
import { CtaBand } from '@/components/grid/cta-band'
import { PageHero } from '@/components/grid/page-hero'
import { Rows } from '@/components/grid/rows'
import { Section } from '@/components/grid/section'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Our Technology Partnership Approach',
  description:
    'Get to know Arctech Info, a software partner helping businesses since 2014 with clear communication, experienced teams, and dependable support.',
}

const commitments = [
  {
    title: 'Understand your business',
    detail:
      'We listen to your goals and learn how your people work. Together, we choose practical solutions and keep the work focused on what matters.',
  },
  {
    title: 'Communicate clearly. Take ownership.',
    detail:
      'We explain progress, challenges, and choices openly. We take responsibility for our commitments and raise problems early so we can resolve them together.',
  },
  {
    title: 'Build quality into the work',
    detail:
      'We review and test throughout development, with attention to security, reliability, and software your team can maintain and improve.',
  },
  {
    title: 'Keep learning. Stay involved.',
    detail:
      'We learn from each project and your feedback. Our teams keep developing their skills, including responsible use of AI, and support your software as needs change.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About us"
        title="People you can trust. Software you can rely on."
        lede="Since 2014, we have helped businesses build and improve software through close collaboration, clear communication, and dependable support."
        facts={[
          { label: 'Company', value: site.legalName },
          { label: 'Working with clients since', value: '2014' },
          { label: 'Based in', value: site.city },
        ]}
      />

      <Section
        label="Approach"
        title="A practical partner for the long term."
        lede={
          <>
            <p>
              Useful software starts with understanding your business: the
              people who use it, the problems they face, and what you want to
              achieve. We work with your team to turn that understanding into
              software that fits everyday work.
            </p>
            <p>
              Our involvement continues as your needs change. We help you
              improve existing systems, plan the next steps, and choose
              technology with maintainability and running costs in mind.
            </p>
          </>
        }
      />

      <Section
        tone="muted"
        label="Commitments"
        title="What you can expect from us"
      >
        <Rows items={commitments} />
      </Section>

      <CtaBand
        title="Looking for a dependable technology partner?"
        text="Tell us what you want to build or improve. Let’s explore how we can help your business move forward."
      />
    </>
  )
}
