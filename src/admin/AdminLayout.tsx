import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Activity, BriefcaseBusiness, Building2, ChevronLeft, FileText, FolderKanban, LayoutDashboard, LogOut, Menu, MessageSquareQuote, Settings, Users, X } from 'lucide-react'
import { requireSupabase } from '../lib/supabase'
import { useAuth } from './authContext'

const links = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Enquiries', to: '/admin/enquiries', icon: FileText },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Services', to: '/admin/services', icon: BriefcaseBusiness },
  { label: 'Testimonials', to: '/admin/testimonials', icon: MessageSquareQuote },
  { label: 'Team', to: '/admin/team', icon: Users },
  { label: 'Website content', to: '/admin/content', icon: Building2 },
  { label: 'Users', to: '/admin/users', icon: Users, adminOnly: true },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
]

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const { profile, session } = useAuth()
  const navigate = useNavigate()
  async function logout() { await requireSupabase().auth.signOut(); navigate('/admin/login', { replace: true }) }
  const sidebar = <><div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5"><a href="/" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded bg-maroon font-display text-xl font-bold text-white">H</span><span><strong className="block font-display text-base text-white">Hanta Studio</strong><small className="text-[11px] text-white/50">Admin workspace</small></span></a><button onClick={() => setOpen(false)} className="rounded p-2 text-white/70 hover:bg-white/10 lg:hidden" aria-label="Close menu"><X size={19} /></button></div><nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">{links.filter(item => !item.adminOnly || profile?.role === 'admin').map(({ label, to, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span></NavLink>)}</nav><div className="border-t border-white/10 p-4"><div className="mb-3 min-w-0 px-2"><p className="truncate text-sm font-medium text-white">{profile?.full_name || session?.user.email}</p><p className="mt-0.5 text-xs capitalize text-white/45">{profile?.role} account</p></div><button onClick={logout} className="flex w-full items-center gap-3 rounded px-3 py-2 text-sm text-white/65 hover:bg-white/5 hover:text-white"><LogOut size={17} /> Sign out</button><a href="/" className="mt-2 flex items-center gap-3 px-3 py-2 text-sm text-white/45 hover:text-white"><ChevronLeft size={16} /> View website</a></div></>
  return <div className="min-h-screen bg-[#F6F5F3] text-charcoal"><aside className="fixed inset-y-0 left-0 z-40 hidden w-[258px] flex-col bg-charcoal lg:flex">{sidebar}</aside>{open && <button aria-label="Close navigation" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}<aside className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-charcoal transition-transform lg:hidden ${open ? 'translate-x-0' : '-translate-x-full'}`}>{sidebar}</aside><div className="min-h-screen lg:pl-[258px]"><header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border bg-white/95 px-4 backdrop-blur sm:px-7"><div className="flex items-center gap-3"><button aria-label="Open navigation" onClick={() => setOpen(true)} className="rounded p-2 text-charcoal hover:bg-warm lg:hidden"><Menu size={21} /></button><div><p className="text-[11px] font-semibold uppercase tracking-[.16em] text-maroon">Hanta Design & Construction</p><p className="mt-0.5 text-xs text-muted">Management portal</p></div></div><div className="hidden items-center gap-2 text-xs text-muted sm:flex"><Activity size={15} className="text-green-700" /> Workspace</div></header><main className="mx-auto max-w-[1500px] p-4 sm:p-7 lg:p-9"><Outlet /></main></div></div>
}
