import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Helmet } from 'react-helmet-async'

export default function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return <>
    <Helmet><title>{title} — Hanta Design &amp; Construction</title><meta name="description" content={description} /></Helmet>
    <main className="bg-warm"><section><div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28"><Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-maroon"><ArrowLeft size={16} /> Home</Link><p className="eyebrow">Hanta Design &amp; Construction</p><h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">{title}</h1><p className="mt-5 max-w-xl text-sm leading-7 text-muted md:text-base">{description}</p><Link to="/contact" className="button-primary mt-8">Start a conversation <ArrowRight size={16} /></Link></div></section></main>
  </>
}
