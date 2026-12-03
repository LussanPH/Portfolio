import { GraduationCap, Languages } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { profile } from '../data/profile.js'

export default function About() {
  const { t, l } = useLanguage()
  const { education } = profile

  return (
    <Section id="sobre" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="card lg:col-span-2 lg:row-span-2">
          <div className="rounded-xl border-l-4 border-accent bg-surface-2 p-4">
            <h3 className="font-mono text-sm text-accent">{t.about.objective}</h3>
            <p className="mt-1 text-lg font-semibold">{l(profile.objective)}</p>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {l(profile.about).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="card" delay={0.1}>
          <h3 className="flex items-center gap-2 font-semibold">
            <GraduationCap size={18} className="text-accent" aria-hidden="true" /> {t.about.education}
          </h3>
          <p className="mt-3 font-medium">{l(education.degree)}</p>
          <p className="text-sm text-muted">{education.school}</p>
          <p className="mt-2 font-mono text-xs text-muted">{l(education.status)}</p>
        </Reveal>

        <Reveal className="card" delay={0.15}>
          <h3 className="flex items-center gap-2 font-semibold">
            <Languages size={18} className="text-accent" aria-hidden="true" /> {t.about.languages}
          </h3>
          <dl className="mt-3 space-y-2">
            {profile.languages.map(({ name, level }) => (
              <div key={l(name)} className="flex justify-between gap-4 text-sm">
                <dt>{l(name)}</dt>
                <dd className="text-muted">{l(level)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
