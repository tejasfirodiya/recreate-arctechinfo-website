import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/forms/enquiry-form'
import { Cell, Cells } from '@/components/grid/cells'
import { PageHero } from '@/components/grid/page-hero'
import { Section } from '@/components/grid/section'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Discuss Your Technology Goals',
  description:
    'Talk to Arctech Info about new software, a system you want to improve, practical AI, or extra support for your team.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Let’s talk about what you need."
        lede="Have a new software idea, a system to improve, or a task AI could help with? Tell us what you need and we’ll help you plan the next step."
        index={[
          { href: '#details', label: 'Contact details' },
          { href: '#message', label: 'Send us a message' },
        ]}
      />

      <Section id="details" label="Contact details">
        <Cells cols={3}>
          <Cell>
            <h2 className="label-mono text-muted-foreground">For enquiries</h2>
            <a
              href={`mailto:${site.enquiriesEmail}`}
              className="link-rule mt-4 w-fit break-all text-xl font-semibold"
            >
              {site.enquiriesEmail}
            </a>
          </Cell>
          <Cell>
            <h2 className="label-mono text-muted-foreground">For support</h2>
            <a
              href={`mailto:${site.supportEmail}`}
              className="link-rule mt-4 w-fit break-all text-xl font-semibold"
            >
              {site.supportEmail}
            </a>
          </Cell>
          <Cell>
            <h2 className="label-mono text-muted-foreground">Office</h2>
            <address className="mt-4 text-pretty not-italic leading-relaxed">
              <span className="font-semibold">{site.legalName}</span>
              <br />
              {site.address}
            </address>
          </Cell>
        </Cells>
      </Section>

      <Section
        id="message"
        label="Send us a message"
        title="Tell us what you want to build or improve."
        lede={
          <p>
            We’ll read your message and get in touch to discuss how we can
            help.
          </p>
        }
      >
        <EnquiryForm variant="contact" />
      </Section>
    </>
  )
}
