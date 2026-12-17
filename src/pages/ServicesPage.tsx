import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import ServiceCard from '../components/ServiceCard'
import SectionHeading from '../components/SectionHeading'
import FAQAccordion from '../components/FAQAccordion'
import CTABanner from '../components/CTABanner'
import { faqs, services as designServices } from '../lib/content'
import { useServices } from '../hooks/usePublicData'
import { CardSkeletons, EmptyContent, QueryError } from '../components/QueryFeedback'

export default function ServicesPage() {
  const services = useServices()
  return <>
    <PageIntro eyebrow="Our Capabilities" title="Architecture & Building Services" description="Whether you need full architectural drawings, turnkey construction, or disciplined site supervision, our Kampala studio delivers clarity at every stage." />
    <main>
      <section className="border-b border-border py-12 md:py-20" aria-label="Our services">
        <div className="mx-auto max-w-site px-5 md:px-8">
          {services.isLoading ? <CardSkeletons count={4} /> : services.isError ? <QueryError onRetry={() => void services.refetch()} /> : !services.data?.length ? <EmptyContent /> : <div className="flex flex-col gap-6 md:gap-8">{services.data.map((service, index) => {
            const design = designServices.find(item => item.title === service.title)
            return <ServiceCard key={service.id} title={service.title} description={service.description} image={service.image_url || design?.image} points={design?.points} icon={service.icon} index={index + 1} featured />
          })}</div>}
        </div>
      </section>
      <section className="bg-warm py-12 md:py-20"><div className="mx-auto max-w-3xl px-5 md:px-8"><SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" className="mb-8" /><FAQAccordion items={faqs} /></div></section>
      <section className="border-t border-border bg-white py-12 md:py-16"><div className="mx-auto flex max-w-site flex-col items-center justify-between gap-5 px-5 sm:flex-row md:px-8"><div><p className="eyebrow">Not sure where to start?</p><h2 className="mt-2 font-display text-2xl font-bold">We can help shape the brief.</h2></div><Link to="/contact" className="button-primary">Talk to our team <ArrowRight size={16} /></Link></div></section>
    </main>
    <CTABanner title="Let’s plan your build." />
  </>
}
