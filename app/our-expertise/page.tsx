import type { Metadata } from 'next'
import { CtaBand } from '@/components/grid/cta-band'
import { ButtonLink } from '@/components/grid/links'
import { PageHero } from '@/components/grid/page-hero'
import { Rows } from '@/components/grid/rows'
import { Section } from '@/components/grid/section'

export const metadata: Metadata = {
  title: 'Software Engineering Expertise',
  description:
    'Explore the skills Arctech Info brings to software development, connected systems, data, cloud services, security, and practical AI.',
}

const expertise = [
  {
    title: 'Practical AI solutions',
    detail:
      'Help people find answers, work with documents, and simplify everyday tasks. We also use AI to support software delivery, with engineers reviewing results and protecting quality.',
  },
  {
    title: 'Web, mobile & business applications',
    detail:
      'Build applications around your users and the way your business works. We create clear, accessible experiences that connect to your systems and are easy to maintain.',
  },
  {
    title: 'Application modernization',
    detail:
      'Make existing software easier to use, support, and improve. We help you plan manageable changes, preserve essential features, and move to newer platforms where it makes sense.',
  },
  {
    title: 'Cloud & connected systems',
    detail:
      'Connect applications, devices, and business information so work flows smoothly. Use Azure and your existing infrastructure to run systems reliably, manage access, and monitor performance.',
  },
  {
    title: 'Data & business insights',
    detail:
      'Bring business information together in clear dashboards and dependable reports. Our Power BI experience helps teams understand performance, answer practical questions, and keep reporting useful as needs change.',
  },
  {
    title: 'Secure, reliable delivery',
    detail:
      'Keep software dependable with secure access, automated tests, and controlled releases. We investigate recurring problems, deliver fixes, and support ongoing improvements as your needs change.',
  },
]

export default function OurExpertisePage() {
  return (
    <>
      <PageHero
        label="Our expertise"
        title="Technical skills, practical results."
        lede="We bring the skills to build reliable software, connect your systems, and make data useful. Our engineers also use AI effectively to help plan, develop, and test solutions."
      >
        <ButtonLink href="/case-studies">View our work</ButtonLink>
      </PageHero>

      <Section
        label="Expertise"
        title="Expertise that makes a practical difference."
        lede={
          <p>
            Build better applications, improve existing systems, and put AI and
            data to useful work, with experienced engineers guiding the
            decisions.
          </p>
        }
      >
        <Rows items={expertise} />
      </Section>

      <CtaBand />
    </>
  )
}
