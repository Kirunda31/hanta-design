import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return <div className="divide-y divide-border rounded border border-border bg-white">
    {items.map((item, index) => <section key={item.question}>
      <h3><button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold md:px-6"><span>{item.question}</span><ChevronDown size={18} className={`shrink-0 text-maroon transition-transform ${open === index ? 'rotate-180' : ''}`} /></button></h3>
      {open === index && <p className="px-5 pb-5 text-sm leading-7 text-muted md:px-6">{item.answer}</p>}
    </section>)}
  </div>
}
