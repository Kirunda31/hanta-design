import { useEffect, useState, type ReactNode } from 'react'
import type { AuthChangeEvent, Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { AuthContext, type AdminProfile } from './authContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profileResult, setProfileResult] = useState<{ userId: string; profile: AdminProfile | null; error: string | null } | null>(null)
  const [isLoading, setIsLoading] = useState(Boolean(supabase))
  const [authEvent, setAuthEvent] = useState<AuthChangeEvent | null>(null)
  const [error, setError] = useState<string | null>(supabase ? null : 'Supabase is not configured. Check the local environment settings.')

  useEffect(() => {
    if (!supabase) return

    let active = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return
      setAuthEvent(event)
      setSession(nextSession)
      setIsLoading(false)
      setError(null)
    })

    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return
      setSession(data.session)
      setError(sessionError?.message ?? null)
      setIsLoading(false)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!session?.user.id || !supabase) return
    let active = true
    void supabase.from('profiles').select('id,full_name,role').eq('id', session.user.id).maybeSingle()
      .then(({ data, error: profileError }) => {
        if (!active) return
        setProfileResult({ userId: session.user.id, profile: data as AdminProfile | null, error: profileError?.message ?? null })
      })

    return () => { active = false }
  }, [session?.user.id])

  const currentProfile = profileResult?.userId === session?.user.id ? profileResult : null
  const isProfileLoading = Boolean(session?.user.id && !currentProfile)
  const currentError = currentProfile?.error ?? error
  return <AuthContext.Provider value={{ session, profile: currentProfile?.profile ?? null, isLoading, isProfileLoading, authEvent, error: currentError }}>{children}</AuthContext.Provider>
}
