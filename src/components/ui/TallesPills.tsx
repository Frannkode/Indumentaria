interface TallesPillsProps {
  talles: string[]
  max?: number
}

export default function TallesPills({ talles, max = 5 }: TallesPillsProps) {
  const visible = talles.slice(0, max)
  const extra = talles.length - max

  return (
    <div className="flex flex-wrap gap-1">
      {visible.map((t) => (
        <span
          key={t}
          className="rounded-sm border border-dark-3 bg-dark-3 px-1.5 py-0.5 text-[10px] text-muted-light"
        >
          {t}
        </span>
      ))}
      {extra > 0 && (
        <span className="rounded-sm border border-dark-3 bg-dark-3 px-1.5 py-0.5 text-[10px] text-muted">
          +{extra}
        </span>
      )}
    </div>
  )
}
