import type { CSSProperties, ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Label({
  as: Tag = 'p',
  className,
  style,
  children,
}: {
  as?: ElementType
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <Tag
      className={cn('label-mono flex items-center gap-3', className)}
      style={style}
      suppressHydrationWarning={true}
    >
      <span aria-hidden="true" className="size-2 shrink-0 bg-mark" />
      {children}
    </Tag>
  )
}
