import type { ReactNode } from 'react'
import { Cell } from './cells'

/** The standard content cell: a heading and a short paragraph, with optional extras below. */
export function TextCell({
  title,
  children,
  footer,
  className,
}: {
  title: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <Cell className={className}>
      <h3 className="text-balance text-xl font-semibold leading-snug">
        {title}
      </h3>
      <div className="mt-3 text-pretty leading-relaxed text-muted-foreground">
        {children}
      </div>
      {footer && <div className="mt-auto pt-8">{footer}</div>}
    </Cell>
  )
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-sm border px-3 py-1.5 font-mono text-sm"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
