import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import FloatingWhatsApp from './FloatingWhatsApp'
import { useSiteSettings } from '../hooks/usePublicData'

const links = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['About', '/about'],
  ['Contact', '/contact'],
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { data: settings } = useSiteSettings(['contacts', 'social_links'])
  const socials = settings?.social_links ?? {}
  const socialLinks = [
    ['Instagram', socials.instagram],
    ['Facebook', socials.facebook],
    ['LinkedIn', socials.linkedin],
  ].filter((item): item is [string, string] => typeof item[1] === 'string' && /^https?:\/\//i.test(item[1]))
  const contacts = settings?.contacts ?? {}
  const phone = typeof contacts.phone === 'string' ? contacts.phone : ''
  const email = typeof contacts.email === 'string' ? contacts.email : ''

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-white">
        <div className="mx-auto flex h-20 max-w-site items-center justify-between gap-6 px-5 md:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2" onClick={() => setMenuOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded bg-maroon font-display text-xl font-bold text-white">H</span>
            <span className="flex flex-col">
              <span className="font-display text-lg font-bold leading-tight">Hanta</span>
              <span className="text-[10px] tracking-wide text-muted">Design &amp; Construction</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `border-b-2 py-2 text-sm font-semibold transition-colors ${isActive ? 'border-maroon text-maroon' : 'border-transparent text-charcoal hover:text-maroon'}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact" className="button-primary hidden sm:inline-flex">Get a Quote</Link>
            <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded border border-border lg:hidden">
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-nav" className="flex flex-col gap-1 border-t border-border bg-white px-5 py-4 lg:hidden" aria-label="Mobile navigation">
          {links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `border-b border-border py-3 text-sm font-semibold ${isActive ? 'text-maroon' : 'text-charcoal'}`}>{label}</NavLink>)}
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="button-primary mt-2">Get a Quote</Link>
        </nav>}
      </header>
      <div className="flex-1"><Outlet /></div>
      <FloatingWhatsApp />
      <footer className="bg-charcoal text-white">
        <div className="mx-auto grid max-w-site gap-10 px-5 py-12 md:grid-cols-3 md:px-8">
          <div><div className="font-display text-2xl font-bold">Hanta</div><p className="mt-2 max-w-xs text-sm leading-6 text-white/65">Designing and building enduring spaces for homes, businesses, and communities.</p></div>
          <div><h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/55">Explore</h2><div className="mt-4 grid grid-cols-2 gap-3 text-sm">{links.slice(1).map(([label, to]) => <Link key={to} className="text-white/80 hover:text-white" to={to}>{label}</Link>)}</div></div>
          <div><h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/55">Start a conversation</h2><Link to="/contact" className="mt-4 inline-block text-sm text-white/80 hover:text-white">Request a project quote <span aria-hidden="true">↗</span></Link>{phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="mt-3 block text-sm text-white/75 hover:text-white">{phone}</a>}{email && <a href={`mailto:${email}`} className="mt-2 block text-sm text-white/75 hover:text-white">{email}</a>}{socialLinks.length > 0 && <div className="mt-4 flex flex-wrap gap-3">{socialLinks.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" className="text-xs text-white/75 underline-offset-4 hover:text-white hover:underline">{label}</a>)}</div>}<p className="mt-5 text-xs text-white/45">Kampala, Uganda</p></div>
        </div>
        <div className="border-t border-white/10"><div className="mx-auto max-w-site px-5 py-4 text-xs text-white/50 md:px-8">© {new Date().getFullYear()} Hanta Design &amp; Construction. All rights reserved.</div></div>
      </footer>
    </div>
  )
}
