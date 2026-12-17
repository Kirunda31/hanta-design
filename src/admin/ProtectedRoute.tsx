import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { AlertCircle, LoaderCircle } from 'lucide-react'
import { useAuth } from './authContext'

export default function ProtectedRoute() {
  const { session, profile, isLoading, isProfileLoading, error } = useAuth()
  const location = useLocation()

  if (isLoading || (session && isProfileLoading)) return <main className="grid min-h-screen place-items-center bg-warm"><div className="flex items-center gap-3 text-sm text-muted"><LoaderCircle size={20} className="animate-spin text-maroon" />Checking your admin access…</div></main>
  if (!session) return <Navigate to="/admin/login" replace state={{ from: location }} />
  if (error) return <main className="grid min-h-screen place-items-center bg-warm px-5"><div role="alert" className="max-w-md rounded border border-border bg-white p-7 text-center"><AlertCircle size={24} className="mx-auto text-maroon" /><h1 className="mt-4 font-display text-2xl font-bold">Couldn’t verify your account</h1><p className="mt-2 text-sm leading-6 text-muted">We couldn’t load your Hanta profile. Check your connection and try again.</p><button type="button" onClick={() => window.location.reload()} className="button-primary mt-5">Try again</button></div></main>
  if (!profile || !['admin', 'staff'].includes(profile.role)) return <Navigate to="/admin/login?access=denied" replace />
  return <Outlet />
}
