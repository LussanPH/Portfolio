import Reveal from './Reveal.jsx'

export default function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm text-accent">// {eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-3 max-w-2xl text-muted">{subtitle}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  )
}
