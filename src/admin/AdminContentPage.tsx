import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CircleAlert, CircleCheck, ExternalLink, LoaderCircle, Save } from 'lucide-react'
import { useForm, type FieldValues, type Path, type UseFormRegister } from 'react-hook-form'
import { useSiteSettings } from '../hooks/usePublicData'
import { requireSupabase } from '../lib/supabase'
import type { Json } from '../lib/database.types'

type HeroFields = { eyebrow: string; headline: string; subtext: string; primaryCta: string; secondaryCta: string }
type StatsFields = { projectsDelivered: number; projectsLabel: string; yearsExperience: number; experienceLabel: string; clientSatisfaction: number; satisfactionLabel: string }
type ContactFields = { pageEyebrow: string; pageTitle: string; pageDescription: string; phone: string; email: string; address: string; hours: string; whatsapp: string }
type AboutFields = { eyebrow: string; headline: string; intro: string; missionTitle: string; missionText: string; visionTitle: string; visionText: string }

type Tab = 'home' | 'about' | 'contact'
const tabs: { id: Tab; label: string; detail: string }[] = [
  { id: 'home', label: 'Home page', detail: 'Hero and key figures' },
  { id: 'about', label: 'About page', detail: 'Company story and purpose' },
  { id: 'contact', label: 'Contact details', detail: 'Address and ways to reach you' },
]
const inputClass = 'mt-2 w-full rounded border border-border bg-white px-3.5 py-3 text-sm text-charcoal outline-none transition placeholder:text-muted/70 focus:border-maroon focus:ring-1 focus:ring-maroon'
const labelClass = 'block text-sm font-medium text-charcoal'

function stringValue(record: Record<string, unknown> | undefined, key: string, fallback: string) {
  const value = record?.[key]
  return typeof value === 'string' ? value : fallback
}

function numberValue(record: Record<string, unknown> | undefined, key: string, fallback: number) {
  const value = record?.[key]
  return typeof value === 'number' ? value : fallback
}

export default function AdminContentPage() {
  const [tab, setTab] = useState<Tab>('home')
  const queryClient = useQueryClient()
  const settings = useSiteSettings(['hero', 'stats', 'about', 'contacts'])
  const hero = settings.data?.hero
  const stats = settings.data?.stats
  const about = settings.data?.about
  const contacts = settings.data?.contacts

  const heroForm = useForm<HeroFields>({ values: {
    eyebrow: stringValue(hero, 'eyebrow', 'Architecture & Turnkey Construction · Uganda'),
    headline: stringValue(hero, 'headline', 'We Build Your Dream'),
    subtext: stringValue(hero, 'subtext', 'Precision architectural design, structural engineering, and full-cycle construction for residential and commercial landmarks across Kampala and East Africa.'),
    primaryCta: stringValue(hero, 'primaryCta', 'Get a Free Quote'),
    secondaryCta: stringValue(hero, 'secondaryCta', 'View Our Projects'),
  } })
  const statsForm = useForm<StatsFields>({ values: {
    projectsDelivered: numberValue(stats, 'projectsDelivered', 120),
    projectsLabel: stringValue(stats, 'projectsLabel', 'Projects completed across Uganda'),
    yearsExperience: numberValue(stats, 'yearsExperience', 14),
    experienceLabel: stringValue(stats, 'experienceLabel', 'Architectural & structural experience'),
    clientSatisfaction: numberValue(stats, 'clientSatisfaction', 98),
    satisfactionLabel: stringValue(stats, 'satisfactionLabel', 'Happy residential & commercial clients'),
  } })
  const aboutForm = useForm<AboutFields>({ values: {
    eyebrow: stringValue(about, 'eyebrow', 'About Hanta'),
    headline: stringValue(about, 'headline', 'Building Trust Across Uganda Since 2012'),
    intro: stringValue(about, 'intro', 'Founded in Kampala, Hanta Design & Construction Company unites architectural imagination with disciplined structural engineering. Guided by our promise—“We Build Your Dream”—we deliver enduring homes, offices, and civic spaces without budget surprises.'),
    missionTitle: stringValue(about, 'missionTitle', 'Crafted Spaces, Accountable Delivery'),
    missionText: stringValue(about, 'missionText', 'We bring design and construction together to create useful, durable places—and stay accountable for quality, cost, and communication from day one.'),
    visionTitle: stringValue(about, 'visionTitle', 'East Africa’s Benchmark for Design-Build'),
    visionText: stringValue(about, 'visionText', 'We aim to set a high standard for thoughtful architecture and dependable delivery across Uganda and the region.'),
  } })
  const contactForm = useForm<ContactFields>({ values: {
    pageEyebrow: stringValue(contacts, 'pageEyebrow', 'Start Your Project'),
    pageTitle: stringValue(contacts, 'pageTitle', 'Request a Project Quote'),
    pageDescription: stringValue(contacts, 'pageDescription', 'Share your plot location, scope, and timeline. Our Kampala architectural and engineering team will respond with a preliminary assessment within two business days.'),
    phone: stringValue(contacts, 'phone', '+256 772 418 920'),
    email: stringValue(contacts, 'email', 'hello@hantaconstruction.ug'),
    address: stringValue(contacts, 'address', 'Plot 14, Kololo Hill Drive, Kampala, Uganda'),
    hours: stringValue(contacts, 'hours', 'Mon–Fri: 8:00 AM – 5:30 PM · Sat: 9:00 AM – 1:00 PM'),
    whatsapp: stringValue(contacts, 'whatsapp', '+256 772 418 920'),
  } })

  const save = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: Record<string, string | number> }) => {
      const { error } = await requireSupabase().from('site_settings').upsert({ key, value: value as Json, is_public: true }, { onConflict: 'key' })
      if (error) throw error
      return key
    },
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: ['site-settings'] }) },
  })

  function saveStatus(key: string) {
    if (save.isPending && save.variables?.key === key) return <span className="inline-flex items-center gap-2 text-xs text-muted"><LoaderCircle size={15} className="animate-spin" /> Saving changes…</span>
    if (save.isSuccess && save.data === key) return <span role="status" className="inline-flex items-center gap-2 text-xs text-green-800"><CircleCheck size={15} /> Saved. Changes are live.</span>
    return <span className="text-xs text-muted">Changes are published as soon as you save.</span>
  }

  function input<T extends FieldValues>(label: string, name: Path<T>, register: UseFormRegister<T>, options?: { type?: string; min?: number; max?: number }) {
    return <label className={labelClass}>{label}<input {...register(name, options?.type === 'number' ? { valueAsNumber: true, min: options.min, max: options.max } : undefined)} type={options?.type || 'text'} min={options?.min} max={options?.max} className={inputClass} /></label>
  }

  function textarea<T extends FieldValues>(label: string, name: Path<T>, register: UseFormRegister<T>, rows = 4) {
    return <label className={labelClass}>{label}<textarea {...register(name)} rows={rows} className={`${inputClass} resize-y`} /></label>
  }

  async function submit(key: string, value: Record<string, string | number>) {
    save.reset()
    try { await save.mutateAsync({ key, value }) } catch { /* error feedback is shown in the editor */ }
  }

  return <div className="mx-auto max-w-5xl">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-maroon">Site editor</p><h1 className="mt-2 font-display text-3xl font-bold sm:text-[34px]">Website content</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Update the words and contact details visitors see on your website.</p></div><a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-border bg-white px-4 py-2.5 text-sm font-medium hover:border-charcoal">View website <ExternalLink size={15} /></a></div>
    {settings.isLoading && <div className="mt-7 flex items-center gap-3 rounded border border-border bg-white p-5 text-sm text-muted"><LoaderCircle size={18} className="animate-spin text-maroon" />Loading saved content…</div>}
    {(settings.isError || save.isError) && <div role="alert" className="mt-6 flex items-start gap-3 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-800"><CircleAlert size={18} className="mt-0.5 shrink-0" /><p>{settings.isError ? 'Couldn’t load saved content. Check your connection and admin access, then retry.' : 'Couldn’t save these changes. Check your connection and try again.'}</p>{settings.isError && <button onClick={() => void settings.refetch()} className="ml-auto shrink-0 font-semibold underline">Retry</button>}</div>}
    <div className="mt-7 grid gap-5 lg:grid-cols-[230px_1fr]">
      <nav aria-label="Website content sections" className="flex gap-2 overflow-x-auto lg:block lg:space-y-2">{tabs.map(item => <button key={item.id} type="button" onClick={() => { setTab(item.id); save.reset() }} aria-current={tab === item.id ? 'page' : undefined} className={`min-w-max rounded border px-4 py-3 text-left transition lg:w-full ${tab === item.id ? 'border-charcoal bg-charcoal text-white' : 'border-border bg-white text-charcoal hover:border-charcoal'}`}><span className="block text-sm font-semibold">{item.label}</span><span className={`mt-1 hidden text-xs lg:block ${tab === item.id ? 'text-white/65' : 'text-muted'}`}>{item.detail}</span></button>)}</nav>
      <section className="min-w-0 rounded border border-border bg-white p-5 shadow-sm sm:p-7">
        {tab === 'home' && <><div className="border-b border-border pb-5"><p className="text-xs font-semibold uppercase tracking-wider text-maroon">Home page</p><h2 className="mt-2 font-display text-2xl font-bold">Hero and key figures</h2><p className="mt-2 text-sm leading-6 text-muted">This content appears in the first section of the home page and its statistics strip.</p></div>
          <form className="mt-6 space-y-7" onSubmit={heroForm.handleSubmit(values => submit('hero', values))}><div className="grid gap-5 sm:grid-cols-2">{input('Eyebrow', 'eyebrow', heroForm.register)}{input('Main headline', 'headline', heroForm.register)}</div>{textarea('Supporting text', 'subtext', heroForm.register, 4)}<div className="grid gap-5 sm:grid-cols-2">{input('Primary button label', 'primaryCta', heroForm.register)}{input('Secondary button label', 'secondaryCta', heroForm.register)}</div><div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">{saveStatus('hero')}<button type="submit" disabled={save.isPending || settings.isLoading} className="button-primary inline-flex items-center gap-2 disabled:opacity-60"><Save size={16} />Save home page</button></div></form>
          <form className="mt-8 border-t border-border pt-7" onSubmit={statsForm.handleSubmit(values => submit('stats', values))}><div><h3 className="font-display text-xl font-semibold">Home page statistics</h3><p className="mt-1 text-sm text-muted">Edit each number and the caption shown below it.</p></div><div className="mt-5 space-y-5">{([['projectsDelivered', 'projectsLabel', 'Projects delivered'], ['yearsExperience', 'experienceLabel', 'Years of experience'], ['clientSatisfaction', 'satisfactionLabel', 'Client satisfaction']] as const).map(([numberKey, labelKey, label]) => <div key={numberKey} className="grid gap-4 rounded border border-border bg-warm/50 p-4 sm:grid-cols-[150px_1fr]"><div>{input(label, numberKey, statsForm.register, { type: 'number', min: 0, max: 100000 })}</div><div>{input('Caption', labelKey, statsForm.register)}</div></div>)}</div><div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">{saveStatus('stats')}<button type="submit" disabled={save.isPending || settings.isLoading} className="button-primary inline-flex items-center gap-2 disabled:opacity-60"><Save size={16} />Save statistics</button></div></form>
        </>}
        {tab === 'about' && <><div className="border-b border-border pb-5"><p className="text-xs font-semibold uppercase tracking-wider text-maroon">About page</p><h2 className="mt-2 font-display text-2xl font-bold">Company story</h2><p className="mt-2 text-sm leading-6 text-muted">Edit the introduction, mission, and vision shown on the About page.</p></div><form className="mt-6 space-y-6" onSubmit={aboutForm.handleSubmit(values => submit('about', values))}><div className="grid gap-5 sm:grid-cols-2">{input('Eyebrow', 'eyebrow', aboutForm.register)}{input('Page headline', 'headline', aboutForm.register)}</div>{textarea('Introduction', 'intro', aboutForm.register, 5)}<div className="grid gap-5 border-t border-border pt-6 md:grid-cols-2"><div className="space-y-4">{input('Mission heading', 'missionTitle', aboutForm.register)}{textarea('Mission text', 'missionText', aboutForm.register, 4)}</div><div className="space-y-4">{input('Vision heading', 'visionTitle', aboutForm.register)}{textarea('Vision text', 'visionText', aboutForm.register, 4)}</div></div><div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">{saveStatus('about')}<button type="submit" disabled={save.isPending || settings.isLoading} className="button-primary inline-flex items-center gap-2 disabled:opacity-60"><Save size={16} />Save About page</button></div></form></>}
        {tab === 'contact' && <><div className="border-b border-border pb-5"><p className="text-xs font-semibold uppercase tracking-wider text-maroon">Contact details</p><h2 className="mt-2 font-display text-2xl font-bold">Kampala studio</h2><p className="mt-2 text-sm leading-6 text-muted">These details appear on the Contact page and in the website footer.</p></div><form className="mt-6 space-y-5" onSubmit={contactForm.handleSubmit(values => submit('contacts', values))}><div className="rounded border border-border bg-warm/50 p-4"><h3 className="font-display text-lg font-semibold">Contact page introduction</h3><div className="mt-4 space-y-4">{input('Eyebrow', 'pageEyebrow', contactForm.register)}{input('Page headline', 'pageTitle', contactForm.register)}{textarea('Introduction', 'pageDescription', contactForm.register, 3)}</div></div><div className="grid gap-5 sm:grid-cols-2">{input('Phone number', 'phone', contactForm.register, { type: 'tel' })}{input('Email address', 'email', contactForm.register, { type: 'email' })}</div>{input('Office address', 'address', contactForm.register)}{input('Working hours', 'hours', contactForm.register)}{input('WhatsApp number', 'whatsapp', contactForm.register, { type: 'tel' })}<div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">{saveStatus('contacts')}<button type="submit" disabled={save.isPending || settings.isLoading} className="button-primary inline-flex items-center gap-2 disabled:opacity-60"><Save size={16} />Save contact details</button></div></form></>}
      </section>
    </div>
  </div>
}
