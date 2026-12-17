import { createContext, useContext } from 'react'
import type { AuthChangeEvent, Session } from '@supabase/supabase-js'

export type AdminProfile = { id: string; full_name: string | null; role: 'admin' | 'staff' }
export type AuthContextValue = {
  session: Session | null
  profile: AdminProfile | null
  isLoading: boolean
  isProfileLoading: boolean
  authEvent: AuthChangeEvent | null
  error: string | null
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
