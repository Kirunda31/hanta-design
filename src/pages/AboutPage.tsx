import { ArrowRight, Check, Clock3, Leaf, Ruler, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/SectionHeading'
import CTABanner from '../components/CTABanner'
import { useSiteSettings, useTeamMembers } from '../hooks/usePublicData'
import { CardSkeletons, EmptyContent, QueryError } from '../components/QueryFeedback'

const values = [
  { icon: ShieldCheck, title: 'Structural Integrity', text: 'Every foundation, slab, and steel member is verified by licensed structural engineers.' },
  { icon: Ruler, title: 'Radical Transparency', text: 'Itemized Bills of Quantities and milestone-based payments, with clear costs from the start.' },
  { icon: Leaf, title: 'Local Craft & Climate', text: 'Passive cooling and locally sourced stone, clay brick, and timber shape each project.' },
  { icon: Clock3, title: 'On-Time Handover', text: 'Disciplined scheduling and proactive procurement keep every build moving forward.' },
]

const milestones = [
  { year: '2012', title: 'Founded in Kampala', text: 'Started as a boutique architectural studio in Kololo focused on custom family homes.' },
  { year: '2016', title: 'Turnkey Construction', text: 'Launched an in-house structural engineering and site execution division.' },
  { year: '2021', title: 'Regional Expansion', text: 'Delivered commercial and hospitality projects in Entebbe and Jinja.' },
  { year: '2026', title: '120+ Completed Works', text: 'Trusted by local institutions and diaspora homeowners across East Africa.' },
]

export default function AboutPage() {
  const teamMembers = useTeamMembers()
  const settings = useSiteSettings(['about'])
  const about = settings.data?.about
  const aboutText = (key: string, fallback: string) => typeof about?.[key] === 'string' ? about[key] as string : fallback
  const headline = aboutText('headline', 'Building Trust Across Uganda Since 2012')
  const intro = aboutText('intro', 'Founded in Kampala, Hanta Design & Construction Company unites architectural imagination with disciplined structural engineering. Guided by our promise—“We Build Your Dream”—we deliver enduring homes, offices, and civic spaces without budget surprises.')
  return <>
    <Helmet><title>{headline} — Hanta Design &amp; Construction</title><meta name="description" content={intro} /><meta property="og:title" content={`${headline} — Hanta Design & Construction`} /><meta property="og:description" content={intro} /></Helmet>
    <main>
      <section className="border-b border-border bg-white py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><p className="eyebrow">{aboutText('eyebrow', 'About Hanta')}</p><h1 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-tight md:text-[44px]">{headline}</h1><p className="mt-5 max-w-3xl text-base leading-7 text-muted md:text-lg md:leading-8">{intro}</p><div className="mt-9 overflow-hidden rounded border border-border"><img src="https://lh3.googleusercontent.com/aida/ALJJyrA5iJNnJCKrag_0u5jKcP18PiyoKQYw60-gIWL2CCph2DEUJzJFnyydyiDX7rsFpyPKJlHCD7kFPZ3unVwtekgm3hbdClDdbgcmKUBROSGjeSwijuVgPiwXUukCvYpomWlXBMt0F2aj6j6vqpcL141ndQxJ1hM1W8C4ntM45jrA5xbWKKmyG3fI4eSs6T3DMqRlUM-k7YnNl_YsJ58cRSx7WoBrDXLN0HDz4nUhK0Rv_DBO36T8stIUeLqBlyoR1w" alt="Hanta Design & Construction studio team reviewing architectural plans in Kampala" fetchPriority="high" className="h-[280px] w-full object-cover sm:h-[420px] lg:h-[500px]" /></div></div></section>
      <section className="bg-warm py-12 md:py-20"><div className="mx-auto grid max-w-site gap-6 px-5 md:grid-cols-2 md:px-8"><article className="rounded border border-border bg-white p-7 md:p-10"><p className="eyebrow">Our Mission</p><h2 className="mt-3 font-display text-2xl font-semibold">{aboutText('missionTitle', 'Crafted Spaces, Accountable Delivery')}</h2><p className="mt-4 text-sm leading-7 text-muted">{aboutText('missionText', 'We bring design and construction together to create useful, durable places—and stay accountable for quality, cost, and communication from day one.')}</p></article><article className="rounded border border-border bg-white p-7 md:p-10"><p className="eyebrow">Our Vision</p><h2 className="mt-3 font-display text-2xl font-semibold">{aboutText('visionTitle', 'East Africa’s Benchmark for Design-Build')}</h2><p className="mt-4 text-sm leading-7 text-muted">{aboutText('visionText', 'We aim to set a high standard for thoughtful architecture and dependable delivery across Uganda and the region.')}</p></article></div></section>
      <section className="py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><SectionHeading eyebrow="How We Operate" title="Our Core Values" description="The principles that guide every drawing, site meeting, and handover." /><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map(({ icon: Icon, title, text }) => <article key={title} className="rounded border border-border bg-white p-6"><Icon size={24} className="text-maroon" /><h3 className="mt-4 font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}</div></div></section>
      <section className="bg-warm py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><SectionHeading eyebrow="Leadership" title="Meet Our Studio Team" description="Architects, engineers, and builders working together from concept through completion." /><div className="mt-8">{teamMembers.isLoading ? <CardSkeletons /> : teamMembers.isError ? <QueryError onRetry={() => void teamMembers.refetch()} /> : !teamMembers.data?.length ? <EmptyContent /> : <div className="grid gap-5 md:grid-cols-3">{teamMembers.data.map(member => <article key={member.id} className="overflow-hidden rounded border border-border bg-white"><div className="aspect-[4/3] overflow-hidden bg-white"><img src={member.image} alt={member.name} loading="lazy" className="h-full w-full object-cover" /></div><div className="p-5"><p className="eyebrow">{member.role}</p><h3 className="mt-2 font-display text-xl font-semibold">{member.name}</h3><p className="mt-3 text-sm leading-6 text-muted">{member.bio}</p></div></article>)}</div>}</div></div></section>
      <section className="py-12 md:py-20"><div className="mx-auto max-w-site px-5 md:px-8"><SectionHeading eyebrow="Our Journey" title="Milestones" /><ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{milestones.map(item => <li key={item.year} className="border-t-2 border-maroon bg-white pt-4"><span className="font-display text-2xl font-bold text-maroon">{item.year}</span><h3 className="mt-2 font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{item.text}</p></li>)}</ol><div className="mt-8 flex items-center gap-2 text-sm text-muted"><Check size={16} className="text-maroon" />Design, engineering, and construction together under one accountable team.</div><Link to="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-maroon">Explore our services <ArrowRight size={16} /></Link></div></section>
    </main>
    <CTABanner />
  </>
}
