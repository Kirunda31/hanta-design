import { Helmet } from 'react-helmet-async'

type Props = { eyebrow: string; title: string; description: string; pageTitle?: string }

export default function PageIntro({ eyebrow, title, description, pageTitle }: Props) {
  return <>
    <Helmet><title>{pageTitle || title} — Hanta Design &amp; Construction</title><meta name="description" content={description} /><meta property="og:title" content={`${pageTitle || title} — Hanta Design & Construction`} /><meta property="og:description" content={description} /></Helmet>
    <section className="border-b border-border bg-white py-12 md:py-20">
      <div className="mx-auto flex max-w-site flex-col gap-4 px-5 md:px-8">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-3xl font-bold leading-tight md:text-[44px] md:leading-[1.14]">{title}</h1>
        <p className="max-w-2xl text-base leading-7 text-muted md:text-lg md:leading-8">{description}</p>
      </div>
    </section>
  </>
}
