import { CtaBand } from '@/components/grid/cta-band'
import { AiOverview } from '@/components/home/ai-overview'
import { Engagement } from '@/components/home/engagement'
import { Hero } from '@/components/home/hero'
import { SelectedWork } from '@/components/home/selected-work'
import { ServicesOverview } from '@/components/home/services-overview'
import { Technology } from '@/components/home/technology'
import { getCaseStudies } from '@/lib/cms'

export default async function HomePage() {
  const studies = await getCaseStudies()
  const featured = studies.filter((study) => study.data.featured)

  return (
    <>
      <Hero work={featured} />
      <ServicesOverview />
      <AiOverview />
      <SelectedWork work={featured} total={studies.length} />
      <Engagement />
      <Technology />
      <CtaBand />
    </>
  )
}
