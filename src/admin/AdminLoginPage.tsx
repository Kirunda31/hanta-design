import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, LoaderCircle } from 'lucide-react'
import { requireSupabase } from '../lib/supabase'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [forgot, setForgot] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/admin'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true); setError(''); setMessage('')
    try {
      const auth = requireSupabase().auth
      if (forgot) {
        const { error: authError } = await auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/admin/reset-password` })
        if (authError) throw authError
        setMessage('If an account exists for that email, a password reset link is on its way.')
      } else {
        const { error: authError } = await auth.signInWithPassword({ email, password })
        if (authError) throw authError
        navigate(returnTo, { replace: true })
      }
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Unable to complete the request.') }
    finally { setBusy(false) }
  }

  return <main className="grid min-h-screen place-items-center bg-warm px-5 py-12"><section className="w-full max-w-md rounded border border-border bg-white p-8 shadow-card">
    <Link to="/" className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded bg-maroon font-display text-xl font-bold text-white">H</span><span className="font-display text-xl font-bold">Hanta</span></Link>
    <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-maroon">Admin Studio</p>
    <h1 className="mt-2 font-display text-3xl font-bold">{forgot ? 'Reset your password' : 'Welcome back'}</h1>
    <p className="mt-2 text-sm text-muted">{forgot ? 'We’ll email you a secure reset link.' : 'Sign in to manage your website.'}</p>
    {new URLSearchParams(location.search).has('reset') && <p role="status" className="mt-4 rounded bg-green-50 p-3 text-sm text-green-800">Password updated. Sign in with your new password.</p>}
    {new URLSearchParams(location.search).has('access') && <p role="alert" className="mt-4 rounded bg-red-50 p-3 text-sm text-red-800">This account does not have admin or staff access.</p>}
    {error && <p role="alert" className="mt-4 rounded bg-red-50 p-3 text-sm text-red-800">{error}</p>}{message && <p role="status" className="mt-4 rounded bg-green-50 p-3 text-sm text-green-800">{message}</p>}
    <form className="mt-7 space-y-4" onSubmit={submit}>
      <label className="block text-sm font-medium">Email address<input required className="mt-2 w-full rounded border border-border px-3 py-3 text-sm outline-none focus:border-maroon" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="username" /></label>
      {!forgot && <label className="block text-sm font-medium">Password<input required className="mt-2 w-full rounded border border-border px-3 py-3 text-sm outline-none focus:border-maroon" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" /></label>}
      <button disabled={busy} className="button-primary flex w-full items-center justify-center gap-2 disabled:opacity-60" type="submit">{busy && <LoaderCircle size={17} className="animate-spin" />}{forgot ? 'Send reset link' : 'Sign in'}</button>
    </form>
    <button type="button" className="mt-4 text-sm text-muted hover:text-maroon" onClick={() => { setForgot(!forgot); setError(''); setMessage('') }}>{forgot ? 'Back to sign in' : 'Forgot password?'}</button>
    <Link to="/" className="mt-6 flex items-center gap-2 text-sm text-muted hover:text-maroon"><ArrowLeft size={15} /> Back to website</Link>
  </section></main>
}
