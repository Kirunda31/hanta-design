import { Quote } from 'lucide-react'

export default function TestimonialCard({ name, role, message }: { name: string; role: string; message: string }) {
  return <figure className="flex h-full flex-col rounded border border-border bg-white p-6 md:p-8">
    <Quote size={24} className="text-maroon" aria-hidden="true" />
    <blockquote className="mt-4 flex-1 font-display text-lg leading-8 text-charcoal">“{message}”</blockquote>
    <figcaption className="mt-6 border-t border-border pt-4"><span className="block text-sm font-semibold">{name}</span><span className="mt-1 block text-xs text-muted">{role}</span></figcaption>
  </figure>
}
