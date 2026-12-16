import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getCaseStudies() {
  const entries = await cms.getEntries('case-studies')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
}

export type CaseStudy = Awaited<ReturnType<typeof getCaseStudies>>[number]
