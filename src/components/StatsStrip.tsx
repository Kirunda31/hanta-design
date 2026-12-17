const defaultStats = [
  { value: '120+', label: 'Projects completed across Uganda' },
  { value: '14 Years', label: 'Architectural & structural experience' },
  { value: '98%', label: 'Happy residential & commercial clients' },
]

export default function StatsStrip({ stats = defaultStats }: { stats?: { value: string; label: string }[] }) {
  return <section className="border-b border-border bg-white" aria-label="Hanta at a glance">
    <div className="mx-auto grid max-w-site divide-y divide-border px-5 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-8">
      {stats.map(stat => <div key={stat.label} className="px-3 py-5 text-center sm:py-7"><div className="font-display text-2xl font-bold text-maroon md:text-3xl">{stat.value}</div><p className="mt-1 text-xs text-muted">{stat.label}</p></div>)}
    </div>
  </section>
}
