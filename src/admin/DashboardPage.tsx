import { useQuery } from '@tanstack/react-query'
import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, CircleAlert, FileText, FolderKanban, LoaderCircle } from 'lucide-react'
import { requireSupabase } from '../lib/supabase'

type RecentEnquiry = { id: string; full_name: string; service: string; location: string | null; status: string; created_at: string }
type DashboardData = { newEnquiries: number; activeProjects: number; completedProjects: number; recent: RecentEnquiry[]; months: number[] }
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

async function loadDashboard(): Promise<DashboardData> {
  const db = requireSupabase()
  const year = new Date().getUTCFullYear()
  const counts = await Promise.all([
    db.from('enquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    db.from('projects').select('id', { count: 'exact', head: true }).eq('status', 'ongoing'),
    db.from('projects').select('id', { count: 'exact', head: true }).eq('status', 'completed'),
    db.from('enquiries').select('id,full_name,service,location,status,created_at').order('created_at', { ascending: false }).limit(6),
  ])
  for (const result of counts) if (result.error) throw result.error
  const monthly = await Promise.all(monthNames.map((_, month) => {
    const from = new Date(Date.UTC(year, month, 1)).toISOString()
    const to = new Date(Date.UTC(year, month + 1, 1)).toISOString()
    return db.from('enquiries').select('id', { count: 'exact', head: true }).gte('created_at', from).lt('created_at', to)
  }))
  const monthlyError = monthly.find(result => result.error)?.error
  if (monthlyError) throw monthlyError
  return { newEnquiries: counts[0].count ?? 0, activeProjects: counts[1].count ?? 0, completedProjects: counts[2].count ?? 0, recent: (counts[3].data ?? []) as RecentEnquiry[], months: monthly.map(result => result.count ?? 0) }
}

const cards = [
  { key: 'newEnquiries' as const, label: 'New enquiries', icon: FileText, hint: 'Need a response' },
  { key: 'activeProjects' as const, label: 'Active projects', icon: BriefcaseBusiness, hint: 'Currently underway' },
  { key: 'completedProjects' as const, label: 'Completed projects', icon: CheckCircle2, hint: 'In your portfolio' },
]
const statusClass: Record<string, string> = { new: 'bg-blue-50 text-blue-700', contacted: 'bg-amber-50 text-amber-800', quote_sent: 'bg-violet-50 text-violet-700', won: 'bg-green-50 text-green-700', lost: 'bg-gray-100 text-gray-600' }
const prettyStatus = (status: string) => status.replaceAll('_', ' ')

export default function DashboardPage() {
  const { data, isLoading, error, refetch, isFetching } = useQuery({ queryKey: ['admin-dashboard'], queryFn: loadDashboard })
  const max = Math.max(1, ...(data?.months ?? []))
  return <div>
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-maroon">Studio overview</p><h1 className="mt-2 font-display text-3xl font-bold sm:text-[34px]">Dashboard</h1><p className="mt-2 text-sm text-muted">Here’s what’s happening with your studio.</p></div><button disabled={isFetching} onClick={() => void refetch()} className="rounded border border-border bg-white px-4 py-2.5 text-sm font-medium hover:border-charcoal disabled:opacity-60">{isFetching ? 'Refreshing…' : 'Refresh data'}</button></div>
    {error && <div role="alert" className="mt-6 flex items-start gap-3 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-800"><CircleAlert size={18} className="mt-0.5 shrink-0" /><div className="flex-1">Couldn’t load dashboard data. Check your admin access and Supabase connection.</div><button onClick={() => void refetch()} className="font-semibold underline">Retry</button></div>}
    <section aria-label="Studio statistics" className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cards.map(({ key, label, icon: Icon, hint }) => <article key={key} className="rounded border border-border bg-white p-5 shadow-sm"><div className="flex items-start justify-between"><div><p className="text-sm text-muted">{label}</p>{isLoading ? <LoaderCircle size={25} className="mt-4 animate-spin text-maroon" /> : <p className="mt-3 font-display text-4xl font-bold">{data?.[key] ?? '—'}</p>}</div><span className="grid h-10 w-10 place-items-center rounded bg-warm text-maroon"><Icon size={19} /></span></div><p className="mt-4 text-xs text-muted">{hint}</p></article>)}</section>
    <section className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]"><article className="rounded border border-border bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="font-display text-lg font-bold">Enquiries per Month</h2><p className="mt-1 text-xs text-muted">New enquiries received in {new Date().getUTCFullYear()}</p></div><FolderKanban size={19} className="text-muted" /></div>{isLoading ? <div className="grid h-52 place-items-center"><LoaderCircle className="animate-spin text-maroon" /></div> : <div className="mt-7 flex h-48 items-end gap-2 sm:gap-3">{monthNames.map((month, index) => <div key={month} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"><span className="text-[10px] text-muted">{data?.months[index] || ''}</span><div title={`${month}: ${data?.months[index] ?? 0}`} className="w-full max-w-8 rounded-t bg-maroon/80 transition-all" style={{ height: `${Math.max(4, ((data?.months[index] ?? 0) / max) * 100)}%` }} /><span className="text-[10px] text-muted">{month}</span></div>)}</div>}</article>
      <article className="overflow-hidden rounded border border-border bg-white"><div className="flex items-center justify-between border-b border-border px-5 py-5"><div><h2 className="font-display text-lg font-bold">Recent enquiries</h2><p className="mt-1 text-xs text-muted">Latest messages from potential clients</p></div><a href="/admin/enquiries" className="flex items-center gap-1 text-xs font-semibold text-maroon hover:underline">View all <ArrowUpRight size={14} /></a></div>{isLoading ? <div className="grid h-44 place-items-center"><LoaderCircle className="animate-spin text-maroon" /></div> : data?.recent.length ? <div className="divide-y divide-border">{data.recent.map(enquiry => <div key={enquiry.id} className="px-5 py-3.5"><div className="flex items-center justify-between gap-3"><p className="truncate text-sm font-semibold">{enquiry.full_name}</p><span className={`shrink-0 rounded px-2 py-1 text-[10px] font-medium capitalize ${statusClass[enquiry.status] || 'bg-gray-100 text-gray-600'}`}>{prettyStatus(enquiry.status)}</span></div><p className="mt-1 truncate text-xs text-muted">{enquiry.service}{enquiry.location ? ` · ${enquiry.location}` : ''}</p><time className="mt-1 block text-[10px] text-muted">{new Date(enquiry.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</time></div>)}</div> : <p className="px-5 py-12 text-center text-sm text-muted">No enquiries yet.</p>}</article></section>
  </div>
}
