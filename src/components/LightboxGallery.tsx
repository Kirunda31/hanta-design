import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type Photo = { src: string; alt: string; caption?: string }

export default function LightboxGallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null)
  const photo = active === null ? null : photos[active]

  useEffect(() => {
    if (!photo) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(null) }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', closeOnEscape); document.body.style.overflow = '' }
  }, [photo])

  const change = (direction: number) => {
    if (active === null) return
    setActive((active + direction + photos.length) % photos.length)
  }

  return <>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {photos.map((item, index) => <button key={`${item.src}-${index}`} type="button" onClick={() => setActive(index)} aria-label={`Enlarge photo: ${item.caption || item.alt}`} className="group relative overflow-hidden rounded border border-border bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon">
        <img src={item.src} alt={item.alt} loading="lazy" className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
        <span className="absolute bottom-3 right-3 rounded bg-charcoal/85 px-3 py-2 text-sm text-white">View photo</span>
      </button>)}
    </div>
    {photo && <div role="dialog" aria-modal="true" aria-label="Project photo viewer" className="fixed inset-0 z-50 grid place-items-center bg-charcoal/95 p-4" onClick={() => setActive(null)}>
      <button type="button" onClick={() => setActive(null)} aria-label="Close gallery" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X /></button>
      {photos.length > 1 && <button type="button" onClick={event => { event.stopPropagation(); change(-1) }} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-8"><ChevronLeft /></button>}
      <figure className="max-h-full max-w-6xl" onClick={event => event.stopPropagation()}><img src={photo.src} alt={photo.alt} className="max-h-[82vh] max-w-full object-contain" /><figcaption className="mt-3 text-center text-sm text-white/80">{photo.caption || photo.alt}</figcaption></figure>
      {photos.length > 1 && <button type="button" onClick={event => { event.stopPropagation(); change(1) }} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-8"><ChevronRight /></button>}
    </div>}
  </>
}
