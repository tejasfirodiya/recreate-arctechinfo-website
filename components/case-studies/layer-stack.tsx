/** Draws a system's layers in order, top to bottom, joined by a connecting rule. */
export function LayerStack({
  layers,
}: {
  layers: { name: string; detail: string }[]
}) {
  return (
    <ol className="flex flex-col p-6 lg:p-8">
      {layers.map((layer, index) => {
        const isLast = index === layers.length - 1
        return (
          <li key={layer.name} className="grid grid-cols-[2rem_1fr] md:grid-cols-[3rem_1fr]">
            <div aria-hidden="true" className="flex flex-col items-center">
              <span className="mt-7 size-3 shrink-0 bg-mark" />
              {!isLast && <span className="w-px flex-1 bg-border" />}
            </div>
            <div className={isLast ? '' : 'pb-4'}>
              <div className="flex flex-col gap-1 rounded-sm border bg-background p-5 md:flex-row md:items-baseline md:gap-8">
                <h3 className="shrink-0 text-lg font-semibold md:w-56">
                  {layer.name}
                </h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  {layer.detail}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
