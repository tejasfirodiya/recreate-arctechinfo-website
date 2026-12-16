import type { Metadata } from 'next'
import { PageHero } from '@/components/grid/page-hero'
import { Rows } from '@/components/grid/rows'
import { Section } from '@/components/grid/section'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Arctech Info handles information submitted through its website contact and quote forms.',
}

const policy = [
  {
    title: 'Information we collect',
    detail:
      'When you contact us or request a quote, we collect the information you submit, such as your name, business contact details, company, project requirements, and any optional attachment.',
  },
  {
    title: 'How we use information',
    detail:
      'We use submitted information to respond to enquiries, assess project requests, provide requested services, prevent abuse, and maintain the security of our website. We do not sell information submitted through these forms.',
  },
  {
    title: 'Sharing and retention',
    detail:
      'Information is shared only with personnel and service providers who need it to respond or operate the service. We retain it only as long as reasonably necessary for the enquiry, legal obligations, and security purposes.',
  },
  {
    title: 'Your choices',
    detail:
      'You may ask us to correct or delete information associated with your enquiry, subject to applicable legal requirements.',
  },
  {
    title: 'Contact',
    detail: (
      <>
        For privacy questions, email{' '}
        <a
          href={`mailto:${site.enquiriesEmail}`}
          className="link-rule font-semibold text-foreground"
        >
          {site.enquiriesEmail}
        </a>
        .
      </>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Privacy"
        title="Privacy Policy"
        lede="How we handle information submitted through this website’s contact and quote forms."
        facts={[{ label: 'Last updated', value: '18 July 2026' }]}
      />
      <Section label="Policy">
        <Rows items={policy} />
      </Section>
    </>
  )
}
