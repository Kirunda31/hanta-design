import { AlertCircle, RefreshCw } from 'lucide-react'

export function QueryLoading({ label = 'Loading content…' }: { label?: string }) {
  return <div role="status" className="rounded border border-border bg-white p-5 text-sm text-muted"><span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-maroon border-r-transparent align-[-3px]" /> <span className="ml-2">{label}</span></div>
}

export function QueryError({ onRetry }: { onRetry: () => void }) {
  return <div role="alert" className="flex flex-col items-start gap-3 rounded border border-red-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"><p className="flex items-center gap-2 text-sm text-charcoal"><AlertCircle size={17} className="shrink-0 text-maroon" />We couldn’t load this content right now. Please try again.</p><button type="button" onClick={onRetry} className="inline-flex items-center gap-2 text-sm font-semibold text-maroon"><RefreshCw size={15} /> Retry</button></div>
}

export function EmptyContent({ children = 'There is no published content to show yet.' }: { children?: string }) {
  return <p className="rounded border border-border bg-white p-6 text-sm text-muted">{children}</p>
}

export function CardSkeletons({ count = 3 }: { count?: number }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading cards">{Array.from({ length: count }, (_, index) => <div key={index} className="overflow-hidden rounded border border-border bg-white"><div className="aspect-[4/3] animate-pulse bg-warm" /><div className="space-y-3 p-5"><div className="h-3 w-1/3 animate-pulse rounded bg-warm" /><div className="h-5 w-3/4 animate-pulse rounded bg-warm" /><div className="h-3 w-full animate-pulse rounded bg-warm" /></div></div>)}</div>
}
