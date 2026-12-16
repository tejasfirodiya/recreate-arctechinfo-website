import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/forms/enquiry-form'
import { PageHero } from '@/components/grid/page-hero'
import { Section } from '@/components/grid/section'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Tell Us About Your Software Project',
  description:
    'Tell Arctech Info what you want to build or improve. Share your software goals and any timing or budget details to start a conversation.',
}

export default function RequestAQuotePage() {
  return (
    <>
      <PageHero
        label="Start a project"
        title="Tell us about your next project."
        lede="Tell us what you want to build or improve, whether it’s a new application, an existing system, or a practical use of AI. We’ll help you work out the next steps."
        facts={[
          { label: 'Enquiries', value: site.enquiriesEmail },
          { label: 'Based in', value: site.city },
        ]}
      />

      <Section
        label="Project details"
        title="Share what you have in mind."
        lede={
          <p>
            Include any timing or budget details you know. You don’t need a
            technical brief to start.
          </p>
        }
      >
        <EnquiryForm variant="quote" />
      </Section>
    </>
  )
}
