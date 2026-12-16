import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function ButtonLink({
  href,
  variant = 'primary',
  icon = 'right',
  className,
  children,
}: {
  href: string
  variant?: 'primary' | 'outline'
  icon?: 'right' | 'up-right'
  className?: string
  children: ReactNode
}) {
  const Icon = icon === 'up-right' ? ArrowUpRight : ArrowRight

  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex h-13 items-center gap-3 rounded-sm px-6 text-base font-semibold transition-colors',
        variant === 'primary'
          ? 'bg-accent text-accent-foreground hover:bg-foreground hover:text-background'
          : 'border border-foreground text-foreground hover:bg-foreground hover:text-background',
        className,
      )}
    >
      {children}
      <Icon
        aria-hidden="true"
        className="size-4 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  )
}

export function ArrowLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group link-rule inline-flex items-center gap-2 font-semibold',
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
      />
    </Link>
  )
}
