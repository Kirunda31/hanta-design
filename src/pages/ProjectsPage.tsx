import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import ProjectCard from '../components/ProjectCard'
import CTABanner from '../components/CTABanner'
import { CardSkeletons, EmptyContent, QueryError } from '../components/QueryFeedback'
import { useProjects } from '../hooks/usePublicData'

const filters = ['All', 'Residential', 'Commercial', 'Renovation', 'Ongoing']

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const [page, setPage] = useState(1)
  const pageSize = 6
  const result = useProjects(filter, page, pageSize)
  const totalPages = Math.max(1, Math.ceil((result.data?.total ?? 0) / pageSize))

  return <>
    <PageIntro eyebrow="Portfolio · Uganda & East Africa" title="Built to Endure" description="Explore our completed and active residential villas, commercial developments, and architectural renovations across Kampala, Entebbe, and Jinja." />
    <main className="bg-warm">
      <section className="mx-auto max-w-site px-5 py-12 md:px-8 md:py-20" aria-label="Project portfolio">
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {filters.map(item => <button key={item} type="button" role="tab" aria-selected={filter === item} onClick={() => { setFilter(item); setPage(1) }} className={`rounded px-5 py-2.5 text-sm font-semibold transition-colors ${filter === item ? 'bg-maroon text-white' : 'border border-border bg-white text-charcoal hover:border-charcoal'}`}>{item}</button>)}
        </div>
        {result.isLoading ? <CardSkeletons count={6} /> : result.isError ? <QueryError onRetry={() => void result.refetch()} /> : !result.data?.items.length ? <EmptyContent>There are no published projects in this category yet.</EmptyContent> : <div className="columns-1 gap-6 md:columns-2 lg:columns-3">{result.data.items.map(project => <ProjectCard key={project.slug} project={project} />)}</div>}
        {result.data && totalPages > 1 && <nav aria-label="Project pages" className="mt-8 flex items-center justify-center gap-4"><button type="button" onClick={() => setPage(value => Math.max(1, value - 1))} disabled={page === 1} className="inline-flex items-center gap-1 rounded border border-border bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40"><ChevronLeft size={16} /> Previous</button><span className="text-sm text-muted">Page {page} of {totalPages}</span><button type="button" onClick={() => setPage(value => Math.min(totalPages, value + 1))} disabled={page >= totalPages} className="inline-flex items-center gap-1 rounded border border-border bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40">Next <ChevronRight size={16} /></button></nav>}
      </section>
    </main>
    <CTABanner title="Have a project in mind?" description="Tell us what you would like to build. Our Kampala studio will help you plan the next step." />
  </>
}
