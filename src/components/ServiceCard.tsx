import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

type Props = {
  title: string
  description: string
  image?: string
  points?: string[]
  index?: number
  featured?: boolean
  icon?: string | null
}

export default function ServiceCard({ title, description, image, points = [], index = 1, featured = false, icon }: Props) {
  const fallbackImage = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
  if (featured) return <article className={`grid overflow-hidden rounded border border-border bg-white lg:grid-cols-2 ${index % 2 === 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
    <div className="min-h-64 overflow-hidden bg-warm"><img src={image || fallbackImage} alt={`${title} by Hanta Design & Construction`} loading="lazy" className="h-full min-h-64 w-full object-cover" /></div>
    <div className="flex flex-col justify-center p-6 md:p-9 lg:p-12">
      <p className="eyebrow">Service {String(index).padStart(2, '0')}</p>
      <h2 className="mt-2 font-display text-2xl font-semibold md:text-3xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-muted">{description}</p>
      <ul className="mt-5 space-y-3">{points.map(point => <li key={point} className="flex gap-2 text-sm text-charcoal"><Check size={17} className="mt-0.5 shrink-0 text-maroon" />{point}</li>)}</ul>
      <Link to="/contact" className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-maroon">Request this service <ArrowRight size={16} /></Link>
    </div>
  </article>

  return <article className="rounded border border-border bg-white p-6 shadow-card">
    <div className="grid h-11 w-11 place-items-center rounded bg-maroon/10 text-maroon"><span className="material-symbols-outlined" aria-hidden="true">{icon || ({ 'Architectural Design': 'architecture', 'Turnkey Construction': 'construction', 'Renovation & Remodeling': 'home_repair_service', 'Project Management': 'engineering' } as Record<string, string>)[title] || 'architecture'}</span></div>
    <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
    <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
    <Link to="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon">Explore service <ArrowRight size={15} /></Link>
  </article>
}
