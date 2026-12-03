import { BrainCircuit, Database, Layers, PanelsTopLeft, Server, Wrench } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import GithubCard from './GithubCard.jsx'
import { techIcons } from './techIcons.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { coreStack, skillGroups, usedInRefs } from '../data/skills.js'

const groupIcons = { server: Server, layout: PanelsTopLeft, database: Database, ai: BrainCircuit, tools: Wrench }

function SkillRow({ skill }) {
  const { t, l } = useLanguage()
  const name = l(skill.name)
  const Icon = techIcons[name]

  return (
    <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line py-2.5">
      <span className="inline-flex items-center gap-2 text-sm font-medium">
        {Icon ? (
          <Icon className="text-accent" aria-hidden="true" />
        ) : (
          <span className="w-3.5 text-center text-accent" aria-hidden="true">›</span>
        )}
        {name}
      </span>
      {skill.usedIn.length > 0 && (
        <span className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <span className="sr-only">{t.skills.usedIn}</span>
          {skill.usedIn.map((id) => (
            <a
              key={id}
              href={usedInRefs[id].href}
              title={`${t.skills.usedIn} ${l(usedInRefs[id].label)}`}
              className="rounded-md bg-surface-2 px-1.5 py-1 font-mono hover:text-accent"
            >
              {l(usedInRefs[id].label)}
            </a>
          ))}
        </span>
      )}
    </li>
  )
}

export default function SkillsBento() {
  const { t, l } = useLanguage()

  return (
    <Section id="skills" eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="card hero-glow flex flex-col justify-between gap-6 md:col-span-2">
          <div>
            <h3 className="flex items-center gap-2 font-semibold">
              <Layers size={18} className="text-accent" aria-hidden="true" /> {t.skills.core}
            </h3>
            <p className="mt-2 max-w-md text-muted">{t.skills.coreText}</p>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {coreStack.map((name) => {
              const Icon = techIcons[name]
              return (
                <li key={name} className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-2 py-6">
                  <Icon className="text-4xl text-accent" aria-hidden="true" />
                  <span className="text-sm font-semibold">{name}</span>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal className="card" delay={0.1}>
          <GithubCard />
        </Reveal>

        {skillGroups.map((group, i) => {
          const Icon = groupIcons[group.icon]
          return (
            <Reveal key={group.id} className={`card ${group.wide ? 'lg:col-span-2' : ''}`} delay={(i % 3) * 0.08}>
              <h3 className="mb-3 flex items-center gap-2 font-semibold">
                <Icon size={18} className="text-accent" aria-hidden="true" /> {l(group.title)}
              </h3>
              <ul className={group.wide ? 'lg:grid lg:grid-cols-2 lg:gap-x-6' : undefined}>
                {group.items.map((skill) => (
                  <SkillRow key={l(skill.name)} skill={skill} />
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
