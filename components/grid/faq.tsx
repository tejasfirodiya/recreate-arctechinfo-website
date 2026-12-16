import { Plus } from 'lucide-react'

export function Faq({
  items,
}: {
  items: { question: string; answer: string }[]
}) {
  return (
    <div className="flex flex-col">
      {items.map((item) => (
        <details key={item.question} className="group border-b last:border-b-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 text-xl font-semibold leading-snug transition-colors hover:bg-muted lg:p-8 [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden="true"
              className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-2xl text-pretty px-6 pb-6 leading-relaxed text-muted-foreground lg:px-8 lg:pb-8">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
