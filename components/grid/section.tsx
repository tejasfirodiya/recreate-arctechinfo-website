import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Label } from './label'
import { ArrowLink } from './links'

const toneClasses = {
  paper: '',
  muted: 'tone-muted',
  ink: 'tone-ink',
  signal: 'tone-signal',
}

/**
 * Every section sits on the same four-column sheet: a quarter-width rail that
 * names the section, and a three-quarter content area. The rail's rule lines
 * up from the header to the footer, which is what holds the grid together.
 */
export function Section({
  id,
  label,
  title,
  lede,
  action,
  tone = 'paper',
  className,
  children,
}: {
  id?: string
  label: string
  title?: ReactNode
  lede?: ReactNode
  action?: { href: string; label: string }
  tone?: keyof typeof toneClasses
  className?: string
  children?: ReactNode
}) {
  const hasChildren = Boolean(children)

  return (
    <section
      id={id}
      className={cn(
        toneClasses[tone],
        'border-b bg-background text-foreground',
        className,
      )}
      suppressHydrationWarning={true}
    >
      <div className="grid lg:grid-cols-4" suppressHydrationWarning={true}>
        <div className="border-b px-6 py-5 lg:border-b-0 lg:border-r lg:p-8" suppressHydrationWarning={true}>
          <Label className="lg:sticky lg:top-28">{label}</Label>
        </div>
        <div className="min-w-0 lg:col-span-3" suppressHydrationWarning={true}>
          {title && (
            <header
              className={cn(
                'px-6 py-12 lg:px-8 lg:py-20',
                hasChildren && 'border-b',
              )}
              suppressHydrationWarning={true}
            >
              <h2 className="display max-w-4xl text-balance text-3xl md:text-5xl">
                {title}
              </h2>
              {lede && (
                <div className="mt-6 flex max-w-2xl flex-col gap-4 text-pretty text-lg leading-relaxed text-muted-foreground" suppressHydrationWarning={true}>
                  {lede}
                </div>
              )}
              {action && (
                <div className="mt-8" suppressHydrationWarning={true}>
                  <ArrowLink href={action.href}>{action.label}</ArrowLink>
                </div>
              )}
            </header>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
