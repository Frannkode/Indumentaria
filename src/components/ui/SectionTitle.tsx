interface SectionTitleProps {
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionTitle({
  title,
  subtitle,
  centered = false,
}: SectionTitleProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wide text-white md:text-5xl">
        {title}
      </h2>
      <div
        className={`mt-2 h-0.5 w-16 bg-primary ${centered ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p className="mt-3 text-sm text-muted-light md:text-base">{subtitle}</p>
      )}
    </div>
  )
}
