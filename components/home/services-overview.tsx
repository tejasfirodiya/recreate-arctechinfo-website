import { Cells } from '@/components/grid/cells'
import { ArrowLink } from '@/components/grid/links'
import { Section } from '@/components/grid/section'
import { TextCell } from '@/components/grid/text-cell'

const offers = [
  {
    title: 'Build digital products',
    text: 'Turn your idea into a useful web, mobile, or desktop application, with support from planning to launch.',
    points: [
      'Product planning and design',
      'Web and mobile development',
      'System integration',
    ],
    href: '/services',
    linkLabel: 'Explore software delivery',
  },
  {
    title: 'Modernize core systems',
    text: 'Make older software easier to use, safer to run, and simpler to improve while keeping the features your business depends on.',
    points: [
      'Application modernization',
      'Cloud services and connected systems',
      'Reliable releases and testing',
    ],
    href: '/our-expertise',
    linkLabel: 'Explore our expertise',
  },
  {
    title: 'Extend your team',
    text: 'Work with experienced engineers who get to know your business and help your team deliver as priorities change.',
    points: [
      'Dedicated technology teams',
      'Improvements and problem solving',
      'Ongoing support',
    ],
    href: '/technology-teams',
    linkLabel: 'Explore technology teams',
  },
]

export function ServicesOverview() {
  return (
    <Section
      label="What we help you do"
      title="From a new idea to software you can rely on."
      lede={
        <p>
          Build something new, simplify everyday work, or improve the software
          you already use.
        </p>
      }
    >
      <Cells cols={3}>
        {offers.map((offer) => (
          <TextCell
            key={offer.title}
            title={offer.title}
            footer={<ArrowLink href={offer.href}>{offer.linkLabel}</ArrowLink>}
          >
            <p>{offer.text}</p>
            <ul className="mt-6 flex flex-col gap-2.5 text-foreground">
              {offer.points.map((point) => (
                <li key={point} className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 -translate-y-0.5 bg-mark"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </TextCell>
        ))}
      </Cells>
    </Section>
  )
}
