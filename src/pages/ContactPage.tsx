import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { z } from 'zod'
import PageIntro from '../components/PageIntro'
import { useCreateEnquiry } from '../hooks/useCreateEnquiry'
import { useSiteSettings } from '../hooks/usePublicData'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
const contactSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  email: z.email('Please enter a valid email address.'),
  service: z.string().min(1, 'Please select a service.'),
  location: z.string().trim().min(2, 'Please enter the project location.'),
  budget_range: z.string(),
  message: z.string().trim().min(10, 'Please add a few details about the project.'),
  file: z.custom<File | undefined>(value => value === undefined || value instanceof File, 'Choose a valid file.')
    .refine(file => !file || file.size <= MAX_FILE_SIZE, 'The file must be 5 MB or smaller.')
    .refine(file => !file || allowedTypes.includes(file.type), 'Upload an image (JPG, PNG, WebP) or PDF.'),
})

type ContactFields = z.infer<typeof contactSchema>
const inputClass = 'w-full rounded border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted outline-none transition focus:border-maroon focus:ring-1 focus:ring-maroon'
const labelClass = 'flex flex-col gap-2 text-xs font-semibold text-charcoal'
const defaults = {
  address: 'Plot 14, Kololo Hill Drive, Kampala, Uganda',
  phone: '+256 772 418 920',
  email: 'hello@hantaconstruction.ug',
  hours: 'Mon–Fri: 8:00 AM – 5:30 PM · Sat: 9:00 AM – 1:00 PM',
}

function settingText(settings: Record<string, unknown> | undefined, key: string, fallback: string) {
  const value = settings?.[key]
  return typeof value === 'string' && value.trim() ? value : fallback
}

export default function ContactPage() {
  const { data: siteSettings } = useSiteSettings(['contacts'])
  const createEnquiry = useCreateEnquiry()
  const [submitted, setSubmitted] = useState(false)
  const contacts = siteSettings?.contacts
  const address = settingText(contacts, 'address', defaults.address)
  const phone = settingText(contacts, 'phone', defaults.phone)
  const email = settingText(contacts, 'email', defaults.email)
  const hours = settingText(contacts, 'hours', defaults.hours)
  const whatsapp = settingText(contacts, 'whatsapp', phone).replace(/\D/g, '')
  const pageEyebrow = settingText(contacts, 'pageEyebrow', 'Start Your Project')
  const pageTitle = settingText(contacts, 'pageTitle', 'Request a Project Quote')
  const pageDescription = settingText(contacts, 'pageDescription', 'Share your plot location, scope, and timeline. Our Kampala architectural and engineering team will respond with a preliminary assessment within two business days.')
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<ContactFields>({
    resolver: zodResolver(contactSchema),
    defaultValues: { full_name: '', phone: '', email: '', service: '', location: '', budget_range: '', message: '', file: undefined },
  })

  const onSubmit = async (values: ContactFields) => {
    setSubmitted(false)
    try {
      await createEnquiry.mutateAsync(values)
      setSubmitted(true)
      reset()
    } catch {
      // The mutation error is shown in the form feedback below.
    }
  }

  const fieldError = (message?: string) => message && <span className="text-xs font-normal text-red-700" role="alert">{message}</span>

  return <>
    <PageIntro eyebrow={pageEyebrow} title={pageTitle} pageTitle="Contact & Quote Request" description={pageDescription} />
    <main className="bg-warm"><section className="mx-auto grid max-w-site items-start gap-6 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-12">
      <section className="rounded border border-border bg-white p-5 sm:p-8 lg:col-span-7" aria-labelledby="brief-title"><h2 id="brief-title" className="font-display text-2xl font-semibold">Project Brief</h2><p className="mt-2 text-sm text-muted">Fields marked with * help us prepare an accurate preliminary estimate.</p>
        <form className="mt-7 flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid gap-5 sm:grid-cols-2"><label className={labelClass}>Full name *<input {...register('full_name')} autoComplete="name" className={inputClass} placeholder="e.g. Sarah Namukasa" />{fieldError(errors.full_name?.message)}</label><label className={labelClass}>Phone / WhatsApp *<input {...register('phone')} type="tel" inputMode="tel" autoComplete="tel" className={inputClass} placeholder="+256 772 000 000" />{fieldError(errors.phone?.message)}</label></div>
          <div className="grid gap-5 sm:grid-cols-2"><label className={labelClass}>Email address *<input {...register('email')} type="email" autoComplete="email" className={inputClass} placeholder="you@example.com" />{fieldError(errors.email?.message)}</label><label className={labelClass}>Service needed *<select {...register('service')} className={inputClass}><option value="">Select a service</option><option>Architectural Design &amp; Approvals</option><option>Turnkey Construction</option><option>Renovation &amp; Remodeling</option><option>Project Management</option></select>{fieldError(errors.service?.message)}</label></div>
          <div className="grid gap-5 sm:grid-cols-2"><label className={labelClass}>Project location *<input {...register('location')} autoComplete="address-level2" className={inputClass} placeholder="e.g. Kololo, Entebbe, Wakiso" />{fieldError(errors.location?.message)}</label><label className={labelClass}>Estimated budget range<select {...register('budget_range')} className={inputClass}><option value="">Select budget range</option><option>UGX 150M – 350M ($40K – $95K)</option><option>UGX 350M – 750M ($95K – $200K)</option><option>UGX 750M – 1.5B ($200K – $400K)</option><option>UGX 1.5B+ ($400K+)</option></select></label></div>
          <label className={labelClass}>Project description *<textarea {...register('message')} rows={4} className={inputClass} placeholder="Tell us about your plot size, number of floors or rooms, and target start date..." />{fieldError(errors.message?.message)}</label>
          <Controller name="file" control={control} render={({ field: { onChange, onBlur, name, ref } }) => <label className={labelClass}>Upload existing plans or site survey (optional)<span className="flex cursor-pointer flex-col items-center gap-2 rounded border border-dashed border-border bg-warm p-6 text-center font-normal text-muted hover:border-maroon"><span className="text-sm">Choose an image or PDF (max 5 MB)</span><input ref={ref} name={name} onBlur={onBlur} type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="sr-only" onChange={event => onChange(event.target.files?.[0] || undefined)} /></span>{fieldError(errors.file?.message)}</label>} />
          {createEnquiry.isError && <p className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">We couldn’t send your request. Please try again, or contact our Kampala studio directly.</p>}
          {submitted && <p className="rounded border border-green-200 bg-green-50 p-3 text-sm text-green-900" role="status">Thank you—your project brief has been received by our Kampala studio.</p>}
          <button type="submit" disabled={createEnquiry.isPending} className="button-primary mt-1 w-fit disabled:cursor-wait disabled:opacity-70">{createEnquiry.isPending ? 'Sending your request…' : 'Submit Quote Request'}</button>
        </form>
      </section>
      <aside className="flex flex-col gap-5 lg:col-span-5"><section className="rounded border border-border bg-white p-5 sm:p-8"><h2 className="font-display text-2xl font-semibold">Kampala Studio</h2><dl className="mt-6 space-y-5">
        <div className="flex gap-3"><MapPin size={19} className="mt-0.5 shrink-0 text-maroon" /><div><dt className="text-[10px] font-semibold uppercase tracking-wider text-muted">Office Address</dt><dd className="mt-1 text-sm leading-6">{address}</dd></div></div>
        <div className="flex gap-3"><Phone size={19} className="mt-0.5 shrink-0 text-maroon" /><div><dt className="text-[10px] font-semibold uppercase tracking-wider text-muted">Phone</dt><dd className="mt-1 text-sm"><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a></dd></div></div>
        <div className="flex gap-3"><Mail size={19} className="mt-0.5 shrink-0 text-maroon" /><div><dt className="text-[10px] font-semibold uppercase tracking-wider text-muted">Email</dt><dd className="mt-1 text-sm"><a href={`mailto:${email}`}>{email}</a></dd></div></div>
        <div className="flex gap-3"><Clock3 size={19} className="mt-0.5 shrink-0 text-maroon" /><div><dt className="text-[10px] font-semibold uppercase tracking-wider text-muted">Working Hours</dt><dd className="mt-1 text-sm leading-6">{hours}</dd></div></div>
      </dl><a href={`https://wa.me/${whatsapp}`} className="mt-7 inline-flex w-full items-center justify-center rounded bg-charcoal px-5 py-3 text-sm font-semibold text-white transition hover:bg-maroon">Chat Directly on WhatsApp</a></section>
      <section className="overflow-hidden rounded border border-border bg-white"><div className="flex items-center justify-between gap-3 border-b border-border p-4"><span className="text-xs font-semibold">Kololo Hill Studio Location</span><span className="text-[10px] font-medium text-maroon">0.3326° N, 32.5897° E</span></div><div className="bg-warm p-4"><svg viewBox="0 0 400 220" className="h-48 w-full" role="img" aria-label="Map grid showing Hanta Kampala Studio on Kololo Hill Drive"><rect width="400" height="220" fill="#F5F3F2" /><path d="M0 55 H400 M0 110 H400 M0 165 H400 M80 0 V220 M160 0 V220 M240 0 V220 M320 0 V220" stroke="#E2DEDC" /><path d="M40 180 Q150 130 220 110 T370 50 M120 20 L210 200" stroke="#ACABAA" strokeWidth="3" fill="none" /><circle cx="220" cy="110" r="14" fill="#FFEDEB" stroke="#8E1F1F" strokeWidth="2" /><circle cx="220" cy="110" r="4" fill="#8E1F1F" /><text x="240" y="116" fill="#2D2D2D" fontSize="12">Hanta Studio</text></svg><p className="mt-2 text-center text-xs text-muted">Kampala · Entebbe · Jinja</p></div></section></aside>
    </section></main>
  </>
}
