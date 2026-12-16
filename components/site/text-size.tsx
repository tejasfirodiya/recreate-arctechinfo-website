'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const scales = [100, 112.5, 125]

export function TextSize() {
  const [level, setLevel] = useState(0)

  function cycle() {
    const next = (level + 1) % scales.length
    document.documentElement.style.fontSize = `${scales[next]}%`
    setLevel(next)
  }

  return (
    <button
      type="button"
      onClick={cycle}
      title="Change text size"
      className="flex w-16 flex-col items-center justify-center gap-1.5 border-l transition-colors hover:bg-muted"
    >
      <span aria-hidden="true" className="text-base font-semibold leading-none">
        A<span className="text-xs">A</span>
      </span>
      <span aria-hidden="true" className="flex gap-0.5">
        {scales.map((scale, index) => (
          <span
            key={scale}
            className={cn('size-1.5', index <= level ? 'bg-accent' : 'bg-border')}
          />
        ))}
      </span>
      <span className="sr-only">
        {`Text size ${scales[level]}%. Activate to change.`}
      </span>
    </button>
  )
}
