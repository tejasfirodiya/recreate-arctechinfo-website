import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Callout } from '@/components/grid/callout'
import { Cell, Cells } from '@/components/grid/cells'
import { CtaBand } from '@/components/grid/cta-band'
import { ArrowLink } from '@/components/grid/links'
import { PageHero } from '@/components/grid/page-hero'
import { Section } from '@/components/grid/section'
import { TextCell } from '@/components/grid/text-cell'

export const metadata: Metadata = {
  title: 'End-to-End Software Engineering Services',
  description:
    'Build, improve, and support your business software with Arctech Info. Explore development, cloud, data, security, and practical AI support.',
}

const services: { title: string; text: string; link?: ReactNode }[] = [
  {
    title: 'Custom Software Development',
    text: 'Build web, mobile, and business applications around the way your team works and what your customers need.',
  },
  {
    title: 'Application Modernization',
    text: 'Update older .NET and Java systems so they are easier to use, maintain, and grow. Move to the cloud where it helps.',
  },
  {
    title: 'Power BI Analytics & Development',
    text: 'Understand your business data with clear Power BI reports and dashboards, backed by experienced support.',
    link: (
      <ArrowLink href="/case-studies/power-bi-managed-support">
        See our support approach
      </ArrowLink>
    ),
  },
  {
    title: 'Connect Your Systems',
    text: 'Connect your applications and data so teams can share information and spend less time entering it twice.',
  },
  {
    title: 'Cloud Services',
    text: 'Move applications to Azure, or combine cloud services with your existing systems, with attention to reliability, security, and cost.',
  },
  {
    title: 'Microservices',
    text: 'Build software in smaller, connected parts so individual features can be updated and expanded as your needs change.',
  },
  {
    title: 'Web Development',
    text: 'Create websites and applications that are easy to use on different devices. We also build GIGW-aligned websites with WCAG 2.2 Level AA accessibility and STQC audit preparation.',
    link: (
      <ArrowLink href="/case-studies/research-portal">
        See our web platform experience
      </ArrowLink>
    ),
  },
  {
    title: 'Mobile Development',
    text: 'Give customers and staff useful mobile apps that are secure, responsive, and easy to improve over time.',
  },
  {
    title: 'Security Services',
    text: 'Protect your applications and data through secure design, access controls, and checks throughout development.',
  },
  {
    title: 'Support and Maintenance',
    text: 'Keep your applications working well with regular updates, issue resolution, and improvements as your needs change.',
  },
  {
    title: 'Automated Testing & Releases',
    text: 'Automate software checks and releases so your team can deliver updates more quickly and consistently.',
  },
  {
    title: 'Technology Consulting',
    text: 'Get clear advice on technology choices, practical uses of AI, project priorities, and a realistic plan for delivery.',
  },
]

const technologies = [
  {
    name: 'ASP.NET Core',
    text: 'Build secure web applications and the services that support them using modern .NET.',
  },
  {
    name: 'Blazor',
    text: 'Create interactive web applications with C#, sharing skills and code across the system.',
  },
  {
    name: 'React & TypeScript',
    text: 'Build responsive screens that are easy to use and adapt as your product grows.',
  },
  {
    name: 'Angular',
    text: 'Build interactive business applications that help people work with complex tasks and information.',
  },
  {
    name: '.NET MAUI',
    text: 'Build apps for Android, iOS, macOS, and Windows while sharing much of the development work.',
  },
  {
    name: 'SQL Server & EF Core',
    text: 'Store, organise, and retrieve business data reliably, with room for your application to grow.',
  },
  {
    name: 'Microsoft Azure',
    text: 'Run applications and data services in the cloud, with tools for security, monitoring, and growth.',
  },
  {
    name: 'APIs & System Integration',
    text: 'Help your applications, partners, and devices share information securely.',
  },
  {
    name: 'Power BI',
    text: 'Make business data easier to understand through clear dashboards and interactive reports.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Software delivery, from idea to impact."
        lede="We help you plan, build, and improve software that fits your business. Our trained engineers use AI to support development and testing, with experienced people responsible for the results."
        index={[
          { href: '#how-we-can-help', label: 'How we can help' },
          { href: '#technologies', label: 'Technologies we use' },
        ]}
      />

      <Section
        id="how-we-can-help"
        label="How we can help"
        title="Get the help you need, from a first idea to everyday support."
      >
        <Cells cols={3}>
          {services.map((service) => (
            <TextCell
              key={service.title}
              title={service.title}
              footer={service.link}
            >
              <p>{service.text}</p>
            </TextCell>
          ))}
        </Cells>
        <Callout
          label="AI training & coaching"
          title="Want to build AI skills within your own team?"
          text="Explore hands-on AI training and live-project coaching, with quarterly or half-yearly refresh sessions."
          href="/ai-training"
          linkLabel="Explore AI training & coaching"
        />
      </Section>

      <Section
        id="technologies"
        tone="muted"
        label="Technologies we use"
        title="Tools that fit your goals."
        lede={
          <p>
            We choose tools that fit your goals, connect with your systems, and
            make your software easier to support.
          </p>
        }
      >
        <Cells cols={3}>
          {technologies.map((technology) => (
            <Cell key={technology.name}>
              <h3 className="font-mono text-base font-medium">
                {technology.name}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {technology.text}
              </p>
            </Cell>
          ))}
        </Cells>
      </Section>

      <CtaBand />
    </>
  )
}
