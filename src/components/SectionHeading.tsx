type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }: Props) {
  return <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2 className="section-title">{title}</h2>
    {description && <p className="mt-4 text-sm leading-7 text-muted md:text-base">{description}</p>}
  </div>
}
