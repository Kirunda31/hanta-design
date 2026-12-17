import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTABanner({ title = 'Ready to Build Your Dream?', description = 'Share your plot location and project brief with our Kampala studio for a preliminary cost and timeline assessment.' }: { title?: string; description?: string }) {
  return <section className="bg-maroon px-5 py-14 text-white md:py-20"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Start Your Project</p><h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">{title}</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/85 md:text-base">{description}</p><Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded bg-white px-6 py-3 text-sm font-semibold text-maroon">Get a Free Quote <ArrowRight size={16} /></Link></div></section>
}
