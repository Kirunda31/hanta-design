import { MessageCircle } from 'lucide-react'
import { useSiteSettings } from '../hooks/usePublicData'

function toWhatsAppNumber(value: unknown) {
  return typeof value === 'string' ? value.replace(/\D/g, '') : ''
}

export default function FloatingWhatsApp() {
  const { data } = useSiteSettings(['contacts'])
  const number = toWhatsAppNumber(data?.contacts?.whatsapp || data?.contacts?.phone)
  if (!number) return null
  return <a href={`https://wa.me/${number}`} target="_blank" rel="noreferrer" aria-label="Chat with Hanta on WhatsApp" className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"><MessageCircle size={25} fill="currentColor" /><span className="sr-only">WhatsApp</span></a>
}
