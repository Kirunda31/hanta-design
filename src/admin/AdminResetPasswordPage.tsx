import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './authContext'
import { requireSupabase } from '../lib/supabase'

export default function AdminResetPasswordPage() {
  const { session, authEvent, isLoading } = useAuth()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('')
    if (password.length < 8) { setError('Use at least 8 characters for your password.'); return }
    if (password !== confirm) { setError('The passwords do not match.'); return }
    setBusy(true)
    try {
      const { error: updateError } = await requireSupabase().auth.updateUser({ password })
      if (updateError) throw updateError
      await requireSupabase().auth.signOut()
      navigate('/admin/login?reset=success', { replace: true })
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Unable to update password.') }
    finally { setBusy(false) }
  }
  const canReset = authEvent === 'PASSWORD_RECOVERY' || new URLSearchParams(window.location.search).get('type') === 'recovery' || Boolean(session)
  return <main className="grid min-h-screen place-items-center bg-warm px-5 py-12"><section className="w-full max-w-md rounded border border-border bg-white p-8 shadow-card"><Link to="/" className="font-display text-xl font-bold">Hanta</Link><p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-maroon">Admin Studio</p><h1 className="mt-2 font-display text-3xl font-bold">Choose a new password</h1>{error && <p role="alert" className="mt-4 rounded bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {isLoading ? <p className="mt-5 text-sm text-muted">Checking reset link…</p> : canReset ? <form onSubmit={submit} className="mt-6 space-y-4"><label className="block text-sm font-medium">New password<input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded border border-border px-3 py-3 text-sm" /></label><label className="block text-sm font-medium">Confirm password<input required minLength={8} type="password" autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} className="mt-2 w-full rounded border border-border px-3 py-3 text-sm" /></label><button disabled={busy} className="button-primary w-full disabled:opacity-60">Update password</button></form> : <p className="mt-4 text-sm leading-6 text-muted">This reset link is missing or has expired. Request a new one from the sign-in page.</p>}
    <Link to="/admin/login" className="mt-6 inline-block text-sm text-maroon">Back to sign in</Link></section></main>
}
