import type { ReactNode } from 'react'

export type RowItem = { title: string; detail: ReactNode }

/** Title in one column, detail across two. Pass `numbered` only for real sequences. */
export function Rows({
  items,
  numbered = false,
}: {
  items: RowItem[]
  numbered?: boolean
}) {
  const List = numbered ? 'ol' : 'ul'

  return (
    <List className="flex flex-col">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="grid border-b last:border-b-0 md:grid-cols-3"
        >
          <div className="flex flex-col gap-3 px-6 pt-6 md:border-r md:p-6 lg:p-8">
            {numbered && (
              <span
                aria-hidden="true"
                className="label-mono text-muted-foreground"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
            )}
            <h3 className="text-balance text-xl font-semibold leading-snug">
              {item.title}
            </h3>
          </div>
          <p className="text-pretty px-6 pb-6 pt-2 leading-relaxed text-muted-foreground md:col-span-2 md:p-6 lg:p-8">
            {item.detail}
          </p>
        </li>
      ))}
    </List>
  )
}
