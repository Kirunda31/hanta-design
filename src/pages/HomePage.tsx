import { ArrowRight, ClipboardCheck, DraftingCompass, Hammer, Ruler } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import ProjectCard from '../components/ProjectCard'
import ServiceCard from '../components/ServiceCard'
import SectionHeading from '../components/SectionHeading'
import StatsStrip from '../components/StatsStrip'
import TestimonialCard from '../components/TestimonialCard'
import CTABanner from '../components/CTABanner'
import { CardSkeletons, EmptyContent, QueryError, QueryLoading } from '../components/QueryFeedback'
import { useFeaturedProjects, useServices, useSiteSettings, useTestimonials } from '../hooks/usePublicData'

const process = [
  { title: 'Consultation', icon: DraftingCompass, text: 'Site assessment, plot topography review, and defining your functional brief and budget range.' },
  { title: 'Design', icon: Ruler, text: 'Architectural drawings, 3D renders, structural engineering, and statutory municipal approvals.' },
  { title: 'Build', icon: Hammer, text: 'Disciplined site execution, vetted material procurement, and regular engineering inspections.' },
  { title: 'Handover', icon: ClipboardCheck, text: 'Final snagging walkthrough, as-built documentation, and keys handed over on schedule.' },
]

export default function HomePage() {
  const settings = useSiteSettings(['hero', 'stats'])
  const featuredProjects = useFeaturedProjects()
  const publishedServices = useServices()
  const publishedTestimonials = useTestimonials()
  const hero = settings.data?.hero
  const statsSettings = settings.data?.stats
  const heroText = (key: string, fallback: string) => typeof hero?.[key] === 'string' ? hero[key] as string : fallback
  const statValue = (key: string, fallback: number) => typeof statsSettings?.[key] === 'number' ? statsSettings[key] as number : fallback
  const statLabel = (key: string, fallback: string) => typeof statsSettings?.[key] === 'string' ? statsSettings[key] as string : fallback
  const stats = [
    { value: `${statValue('projectsDelivered', 120)}+`, label: statLabel('projectsLabel', 'Projects completed across Uganda') },
    { value: `${statValue('yearsExperience', 14)} Years`, label: statLabel('experienceLabel', 'Architectural & structural experience') },
    { value: `${statValue('clientSatisfaction', 98)}%`, label: statLabel('satisfactionLabel', 'Happy residential & commercial clients') },
  ]

  return <>
    <Helmet><title>Hanta Design &amp; Construction — We Build Your Dream</title><meta name="description" content="Precision architectural design, structural engineering, and turnkey construction across Kampala and Uganda. We build your dream." /><meta property="og:title" content="Hanta Design & Construction — We Build Your Dream" /><meta property="og:description" content="Architecture, structural engineering, and turnkey construction across Uganda." /></Helmet>
    <main id="top">
      <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-charcoal text-white md:min-h-[640px]">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrDrayUwY_OwgcooSQqbrA7Ue6szJKs9wGqNPy1kmja7QQCm9SoLs7xm1SK6jzVFetStR5T9Z2HOgfcLY-X8GLMH38m8q6tFJ4Gg4rZtj2nj077Oh3sStwwDcTIySxx6LPkJ9i3HjsHEnnMYRJMzCVkytFUCtMJnowAkq18Dh-whK4JOF4ZEqu4ZKwf5CJZQhqMY8nhPK1RIentMN_HESuj4RoW2XJfYmLC38U1c9cHux_EjMWsv_cnkmK9Kpg" alt="Modern contemporary building under construction by Hanta Design & Construction in Kampala" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/95 via-charcoal/70 to-charcoal/20" />
        <div className="mx-auto w-full max-w-site px-5 py-20 md:px-8 md:py-28"><div className="max-w-2xl"><p className="mb-5 border-l-2 border-maroon pl-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">{heroText('eyebrow', 'Architecture & Turnkey Construction · Uganda')}</p><h1 className="font-display text-4xl font-bold leading-[1.12] md:text-[56px] md:leading-[1.1]">{heroText('headline', 'We Build Your Dream')}</h1><p className="mt-6 max-w-xl text-sm leading-7 text-white/85 md:text-base md:leading-8">{heroText('subtext', 'Precision architectural design, structural engineering, and full-cycle construction for residential and commercial landmarks across Kampala and East Africa.')}</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/contact" className="button-primary">{heroText('primaryCta', 'Get a Free Quote')} <ArrowRight size={16} /></Link><Link to="/projects" className="inline-flex items-center justify-center rounded border border-white/55 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-charcoal">{heroText('secondaryCta', 'View Our Projects')}</Link></div></div></div>
      </section>
      <StatsStrip stats={stats} />
      {settings.isError && <div className="mx-auto max-w-site px-5 pt-4 md:px-8"><QueryError onRetry={() => void settings.refetch()} /></div>}
      <section id="services" className="border-b border-border bg-warm py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><SectionHeading eyebrow="What We Do" title="End-to-End Building Expertise" description="Integrated architectural planning and disciplined site execution under one accountable team." /><div className="mt-8">{publishedServices.isLoading ? <CardSkeletons count={4} /> : publishedServices.isError ? <QueryError onRetry={() => void publishedServices.refetch()} /> : !publishedServices.data?.length ? <EmptyContent /> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{publishedServices.data.map(service => <ServiceCard key={service.id} title={service.title} description={service.description} icon={service.icon} />)}</div>}</div><Link to="/services" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-maroon">Explore all services <ArrowRight size={16} /></Link></div></section>
      <section id="projects" className="py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><div className="mb-8 flex items-end justify-between gap-4"><SectionHeading eyebrow="Selected Work" title="Featured Projects" /><Link to="/projects" className="hidden items-center gap-2 text-sm font-semibold text-maroon sm:inline-flex">View all projects <ArrowRight size={16} /></Link></div>{featuredProjects.isLoading ? <CardSkeletons /> : featuredProjects.isError ? <QueryError onRetry={() => void featuredProjects.refetch()} /> : !featuredProjects.data?.length ? <EmptyContent /> : <div className="grid gap-5 md:grid-cols-3">{featuredProjects.data.map(project => <ProjectCard key={project.slug} project={project} />)}</div>}<Link to="/projects" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon sm:hidden">View all projects <ArrowRight size={16} /></Link></div></section>
      <section id="process" className="border-y border-border bg-warm py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><SectionHeading eyebrow="Our Process" title="How We Work" description="A transparent four-stage workflow designed to protect your budget, timeline, and structural quality." /><ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{process.map((step, index) => { const Icon = step.icon; return <li key={step.title} className="relative rounded border border-border bg-white p-6"><div className="flex items-center justify-between"><span className="font-display text-2xl font-bold text-maroon">0{index + 1}</span><Icon size={22} className="text-maroon" /></div><h3 className="mt-5 font-display text-xl font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{step.text}</p></li> })}</ol></div></section>
      <section className="py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><SectionHeading eyebrow="Client Stories" title="What Our Clients Say" /><div className="mt-8">{publishedTestimonials.isLoading ? <QueryLoading label="Loading client stories…" /> : publishedTestimonials.isError ? <QueryError onRetry={() => void publishedTestimonials.refetch()} /> : !publishedTestimonials.data?.length ? <EmptyContent /> : <div className="grid gap-5 md:grid-cols-2">{publishedTestimonials.data.map(item => <TestimonialCard key={item.id} name={item.name} role={item.role} message={item.message} />)}</div>}</div></div></section>
      <div id="contact"><CTABanner /></div>
      <section className="mx-auto grid max-w-site gap-4 px-5 pb-12 sm:grid-cols-3 md:px-8"><div className="rounded border border-border bg-warm p-5"><p className="eyebrow">Built with care</p><p className="mt-2 text-sm leading-6 text-muted">Thoughtful planning and lasting materials at every stage.</p></div><div className="rounded border border-border bg-warm p-5"><p className="eyebrow">One accountable team</p><p className="mt-2 text-sm leading-6 text-muted">Architecture, engineering, and construction in close coordination.</p></div><div className="rounded border border-border bg-warm p-5"><p className="eyebrow">Clear communication</p><p className="mt-2 text-sm leading-6 text-muted">Regular updates keep you close to every decision and milestone.</p></div></section>
    </main>
  </>
}
