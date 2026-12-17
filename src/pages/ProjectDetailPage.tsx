import { useState } from 'react'
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import ProjectCard from '../components/ProjectCard'
import LightboxGallery from '../components/LightboxGallery'
import SectionHeading from '../components/SectionHeading'
import CTABanner from '../components/CTABanner'
import { useProjectBySlug, useProjects } from '../hooks/usePublicData'
import { CardSkeletons, EmptyContent, QueryError, QueryLoading } from '../components/QueryFeedback'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const detail = useProjectBySlug(slug)
  const otherProjects = useProjects('All', 1, 4)
  const [range, setRange] = useState(55)

  if (detail.isLoading) return <main className="mx-auto max-w-site px-5 py-20 md:px-8"><QueryLoading label="Loading project details…" /></main>
  if (detail.isError) return <main className="mx-auto max-w-site px-5 py-20 md:px-8"><QueryError onRetry={() => void detail.refetch()} /></main>
  const project = detail.data
  if (!project) return <main className="mx-auto max-w-site px-5 py-20 md:px-8"><p className="eyebrow">Project not found</p><h1 className="mt-3 font-display text-3xl font-bold">We couldn’t find that project.</h1><Link to="/projects" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-maroon"><ArrowLeft size={16} /> Back to projects</Link></main>

  const gallery = project.gallery.length ? project.gallery : [{ src: project.image, alt: project.imageAlt, caption: project.title }]
  const others = otherProjects.data?.items.filter(item => item.slug !== project.slug).slice(0, 3) ?? []

  return <>
    <Helmet><title>{project.title} — Hanta Design &amp; Construction</title><meta name="description" content={project.summary} /><meta property="og:title" content={project.title} /><meta property="og:description" content={project.summary} /><meta property="og:image" content={project.image} /></Helmet>
    <main>
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-site px-5 pt-8 md:px-8 md:pt-10"><div className="mb-5 flex items-center gap-2 text-sm text-muted"><Link to="/projects" className="hover:text-maroon">Projects</Link><span>/</span><span>{project.title}</span></div><p className="eyebrow">{project.category} · {project.location}</p><h1 className="my-3 max-w-4xl font-display text-3xl font-bold md:text-[44px]">{project.title}</h1><p className="mb-8 max-w-3xl text-sm leading-7 text-muted md:text-base">{project.summary}</p><div className="overflow-hidden rounded border border-border bg-warm"><img src={project.image} alt={project.imageAlt} fetchPriority="high" className="h-[300px] w-full object-cover sm:h-[440px] lg:h-[540px]" /></div></div>
        <dl className="mx-auto grid max-w-site grid-cols-2 gap-5 px-5 py-7 sm:grid-cols-3 lg:grid-cols-5 md:px-8">{[['Location', project.location], ['Year', String(project.year)], ['Size', project.size], ['Status', project.status], ['Client Type', project.category === 'Residential' ? 'Private Residential' : project.category]].map(([key, value]) => <div key={key} className="border-t border-border pt-3"><dt className="text-[10px] font-semibold uppercase tracking-wider text-muted">{key}</dt><dd className="mt-2 text-sm font-semibold">{value}</dd></div>)}</dl>
      </section>

      <section className="mx-auto grid max-w-site gap-8 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section><p className="eyebrow">01 · Overview</p><h2 className="section-title">Project Overview</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-muted md:text-base md:leading-8">{project.overview}</p></section>
          <section><p className="eyebrow">02 · Engineering</p><h2 className="section-title">Challenge &amp; Solution</h2><div className="mt-6 grid gap-4 sm:grid-cols-2"><article className="rounded border border-border bg-warm p-6"><h3 className="font-display text-xl font-semibold">The Challenge</h3><p className="mt-3 text-sm leading-7 text-muted">{project.challenge}</p></article><article className="rounded border border-border bg-white p-6"><h3 className="font-display text-xl font-semibold">Our Solution</h3><p className="mt-3 text-sm leading-7 text-muted">{project.solution}</p></article></div></section>
          <section><div className="mb-5 flex items-end justify-between gap-4"><div><p className="eyebrow">03 · Documentation</p><h2 className="section-title">Project Gallery</h2></div><span className="hidden text-sm text-muted sm:block">Select a photo to enlarge</span></div><LightboxGallery photos={gallery} /></section>
          <section><div className="mb-5"><p className="eyebrow">04 · Transformation</p><h2 className="section-title">Before &amp; After</h2><p className="mt-3 text-sm text-muted">Drag the slider to compare the site stage with the completed project.</p></div><div className="relative h-[280px] overflow-hidden rounded border border-border sm:h-[380px]"><img src={project.image} alt={`Completed ${project.title}`} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - range}% 0 0)` }}><img src={gallery[gallery.length - 1].src} alt="Earlier construction stage" className="h-full w-full object-cover" /></div><span className="absolute left-3 top-3 rounded bg-charcoal/85 px-2 py-1 text-xs text-white">Before · Site works</span><span className="absolute right-3 top-3 rounded bg-maroon px-2 py-1 text-xs text-white">After · Completed</span><div className="absolute bottom-0 top-0 w-0.5 bg-maroon" style={{ left: `${range}%` }} /><input type="range" min="5" max="95" value={range} aria-label="Compare project before and after" onChange={event => setRange(Number(event.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" /></div></section>
        </div>
        <aside className="h-fit rounded border border-border bg-white p-6 lg:sticky lg:top-28 lg:col-span-4 md:p-8"><p className="eyebrow">Project Brief</p><h2 className="mt-2 font-display text-2xl font-semibold">Interested in a similar build?</h2><p className="mt-3 text-sm leading-6 text-muted">Share your plot location and target size to receive a tailored architectural and construction estimate.</p><dl className="my-6 divide-y divide-border border-y border-border text-sm"><div className="flex justify-between gap-4 py-3"><dt className="text-muted">Delivery scope</dt><dd className="text-right">Design &amp; turnkey build</dd></div><div className="flex justify-between gap-4 py-3"><dt className="text-muted">Timeline</dt><dd>14 months</dd></div><div className="flex justify-between gap-4 py-3"><dt className="text-muted">Structure</dt><dd>Reinforced concrete</dd></div></dl><Link to="/contact" className="button-primary w-full">Request a similar project <ArrowRight size={16} /></Link><a href="https://wa.me/256772418920" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded border border-border px-5 py-3 text-sm font-semibold hover:border-charcoal"><MessageCircle size={16} className="text-maroon" /> Chat on WhatsApp</a></aside>
      </section>

      <section className="bg-warm py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><div className="mb-7 flex items-end justify-between gap-4"><SectionHeading eyebrow="More Works" title="Similar Projects" /><Link to="/projects" className="hidden items-center gap-2 text-sm font-semibold text-maroon sm:inline-flex">All projects <ArrowRight size={16} /></Link></div>{otherProjects.isLoading ? <CardSkeletons /> : otherProjects.isError ? <QueryError onRetry={() => void otherProjects.refetch()} /> : !others.length ? <EmptyContent /> : <div className="grid gap-5 md:grid-cols-3">{others.map(item => <ProjectCard key={item.slug} project={item} />)}</div>}</div></section>
    </main>
    <CTABanner title="Build a space that lasts." />
  </>
}
