import { ButtonLink } from '@/components/grid/links'
import { PageHero } from '@/components/grid/page-hero'

export default function NotFound() {
  return (
    <PageHero
      label="Error 404"
      title="This page isn’t on the grid."
      lede="The page may have moved or the address may be mistyped. Start again from the home page, or go straight to our work."
    >
      <ButtonLink href="/">Back to home</ButtonLink>
      <ButtonLink href="/case-studies" variant="outline">
        View our work
      </ButtonLink>
    </PageHero>
  )
}
