import { Link, useLocation } from 'react-router-dom'

export default function AdminPlaceholderPage() {
  const { pathname } = useLocation()
  const section = pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ') || 'Dashboard'
  return <main className="grid min-h-screen place-items-center bg-warm px-5"><section className="max-w-lg rounded border border-border bg-white p-8 text-center shadow-card"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-maroon">Hanta Admin Studio</p><h1 className="mt-3 font-display text-3xl font-bold capitalize">{section}</h1><p className="mt-3 text-sm leading-6 text-muted">This admin area will be connected to Supabase in a later build step.</p><Link to="/admin/login" className="button-primary mt-6">Go to sign in</Link></section></main>
}
