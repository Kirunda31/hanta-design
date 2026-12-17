import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../lib/content'

export default function ProjectCard({ project }: { project: Project }) {
  return <article className="mb-6 break-inside-avoid overflow-hidden rounded border border-border bg-white transition-colors hover:border-charcoal">
    <Link to={`/projects/${project.slug}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon">
      <div className="aspect-[4/3] overflow-hidden bg-warm">
        <img src={project.image} alt={project.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-col gap-2 p-5 md:p-6">
        <div className="flex items-center justify-between gap-3"><span className="text-[11px] font-semibold uppercase tracking-wider text-muted">{project.category}</span><span className={`rounded-sm px-2 py-1 text-[10px] font-semibold ${project.status === 'Completed' ? 'bg-green-100 text-green-900' : 'bg-red-50 text-maroon'}`}>{project.status}</span></div>
        <div className="flex items-start justify-between gap-2"><h2 className="font-display text-xl font-semibold transition-colors group-hover:text-maroon">{project.title}</h2><ArrowUpRight size={18} className="mt-1 shrink-0 text-maroon" /></div>
        <p className="text-xs text-muted">{project.location} · {project.year}</p>
        <p className="text-sm leading-6 text-muted">{project.size} · {project.summary}</p>
      </div>
    </Link>
  </article>
}
