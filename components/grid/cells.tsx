import Link from 'next/link'
import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const columnClasses = {
  1: '',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
}

const cellClasses = 'flex flex-col border-b border-r p-6 lg:p-8'

/**
 * A ruled grid. Every cell draws its own right and bottom rule; the wrapper
 * clips the outermost ones so they never double up with the surrounding frame.
 */
export function Cells({
  cols = 3,
  as: Tag = 'div',
  className,
  children,
}: {
  cols?: keyof typeof columnClasses
  as?: ElementType
  className?: string
  children: ReactNode
}) {
  return (
    <div className="overflow-hidden" suppressHydrationWarning={true}>
      <Tag
        className={cn('-mb-px -mr-px grid', columnClasses[cols], className)}
        suppressHydrationWarning={true}
      >
        {children}
      </Tag>
    </div>
  )
}

export function Cell({
  as: Tag = 'div',
  className,
  children,
}: {
  as?: ElementType
  className?: string
  children: ReactNode
}) {
  return <Tag className={cn(cellClasses, className)} suppressHydrationWarning={true}>{children}</Tag>
}

export function LinkCell({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  return (
    <Link href={href} className={cn('cell-link', cellClasses, className)} suppressHydrationWarning={true}>
      {children}
    </Link>
  )
}
