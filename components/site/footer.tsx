import Link from 'next/link'
import { footerNav, site } from '@/lib/site'

export function Footer() {
  return (
    <footer className="bg-background" suppressHydrationWarning={true}>
      <div className="overflow-hidden" suppressHydrationWarning={true}>
        <div className="-mb-px -mr-px grid md:grid-cols-2 lg:grid-cols-4" suppressHydrationWarning={true}>
          <div className="flex flex-col gap-6 border-b border-r p-6 lg:p-8">
            <p className="display text-2xl">{site.name}</p>
            <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">
              {site.tagline}
            </p>
            <address className="mt-auto flex flex-col gap-1 not-italic">
              <a
                href={`mailto:${site.enquiriesEmail}`}
                className="link-rule w-fit font-semibold"
              >
                {site.enquiriesEmail}
              </a>
              <span className="text-muted-foreground">{site.city}</span>
            </address>
          </div>

          {footerNav.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="border-b border-r p-6 lg:p-8"
            >
              <h2 className="label-mono text-muted-foreground">{group.title}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t px-6 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>{`© ${new Date().getFullYear()} ${site.legalName}.`}</p>
        <Link href="/privacy" className="underline-offset-4 hover:underline">
          Privacy policy
        </Link>
      </div>
    </footer>
  )
}
