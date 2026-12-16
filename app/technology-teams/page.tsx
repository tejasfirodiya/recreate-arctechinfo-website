import type { Metadata } from 'next'
import { Callout } from '@/components/grid/callout'
import { Cells } from '@/components/grid/cells'
import { CtaBand } from '@/components/grid/cta-band'
import { ButtonLink } from '@/components/grid/links'
import { PageHero } from '@/components/grid/page-hero'
import { Section } from '@/components/grid/section'
import { TextCell } from '@/components/grid/text-cell'

export const metadata: Metadata = {
  title: 'Technology Teams for Your Delivery Roadmap',
  description:
    'Add experienced developers, designers, testers, and specialists to your team, with technical teams trained to use AI effectively.',
}

const roles = [
  {
    title: 'Software engineering',
    text: 'Build and improve web, mobile, and business applications. Our developers work with your team from planning through release, using AI where useful and reviewing and testing the results.',
  },
  {
    title: 'Product & UX design',
    text: 'Turn user needs into clear, accessible experiences. Our designers help you explore ideas, test prototypes, and create screens that make everyday tasks easier.',
  },
  {
    title: 'Quality engineering',
    text: 'Find problems early and release with confidence. Our test specialists check real user journeys, investigate issues, and automate repeatable checks as your software grows.',
  },
  {
    title: 'Cloud & DevOps engineering',
    text: 'Keep development environments and releases running smoothly. Our engineers automate delivery, manage cloud configuration, and monitor applications so your team can respond to problems quickly.',
  },
  {
    title: 'Business analysis & delivery coordination',
    text: 'Turn business needs into clear requirements and achievable priorities. Our analysts and project managers help your team plan the work, track progress, and keep everyone informed.',
  },
  {
    title: 'Application support',
    text: 'Keep business software working well after launch. Our support specialists investigate issues, help users, coordinate fixes, and turn recurring problems into practical improvements.',
  },
]

export default function TechnologyTeamsPage() {
  return (
    <>
      <PageHero
        label="Technology teams"
        title="The right people, working with your team."
        lede="Add experienced developers, designers, and specialists who work closely with your team. Our technical teams are trained to use AI effectively, with careful review and testing to support faster, reliable delivery."
      >
        <ButtonLink href="/request-a-quote" icon="up-right">
          Start a project
        </ButtonLink>
        <ButtonLink href="/contact-us" variant="outline">
          Contact our team
        </ButtonLink>
      </PageHero>

      <Section
        label="Roles"
        title="The skills your team needs to move forward."
        lede={
          <p>
            Bring experienced people into your team to build software, improve
            delivery, and support the systems your business relies on.
          </p>
        }
      >
        <Cells cols={3}>
          {roles.map((role) => (
            <TextCell key={role.title} title={role.title}>
              <p>{role.text}</p>
            </TextCell>
          ))}
        </Cells>
        <Callout
          label="AI training & coaching"
          title="Build AI skills within your existing team."
          text="Hands-on training and coaching through a live project, with quarterly or half-yearly refresh sessions to keep skills current."
          href="/ai-training"
          linkLabel="Explore AI training & coaching"
        />
      </Section>

      <CtaBand
        title="What skills would help your team deliver?"
        text="Tell us about your project, the skills you need, and how you work. We’ll discuss the right support for your team."
      />
    </>
  )
}
