import { Briefcase, FlaskConical } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { experiences } from '../data/experience.js'

export default function ExperienceTimeline() {
  const { t, l } = useLanguage()

  return (
    <Section id="experiencia" eyebrow={t.experience.eyebrow} title={t.experience.title}>
      <ol className="relative ml-4 space-y-6 border-l border-line">
        {experiences.map((item) => {
          const Icon = item.kind === 'work' ? Briefcase : FlaskConical
          return (
            <li key={item.id} id={`exp-${item.id}`} className="relative pl-8">
              <span title={t.experience[item.kind]} className="absolute -left-4 top-5 grid size-8 place-items-center rounded-full border border-line bg-surface text-accent">
                <Icon size={15} aria-hidden="true" />
                <span className="sr-only">{t.experience[item.kind]}</span>
              </span>
              <Reveal className="card">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold">
                    {item.org}
                    {item.orgFull && <span className="ml-2 text-sm font-normal text-muted">{l(item.orgFull)}</span>}
                  </h3>
                  <p className="font-mono text-xs text-muted">
                    {item.start} – {item.end ?? t.experience.present}
                  </p>
                </div>
                <p className="text-sm font-semibold text-accent">{l(item.role)}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
                  {l(item.bullets).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li key={tag} className="chip">{tag}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
