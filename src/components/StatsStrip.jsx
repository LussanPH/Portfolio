import Reveal from './Reveal.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useGithubStats } from '../hooks/useGithubStats.js'
import { experiences } from '../data/experience.js'

export default function StatsStrip() {
  const { t } = useLanguage()
  const { stats } = useGithubStats()

  const items = [
    [1, t.stats.production],
    [experiences.filter((item) => item.kind === 'work' && !item.end).length, t.stats.current],
    [experiences.filter((item) => item.kind === 'research').length, t.stats.research],
    [stats.publicRepos, t.stats.repos],
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Reveal>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {items.map(([value, label]) => (
            <li key={label} className="bg-surface p-5 text-center">
              <span className="block font-mono text-3xl font-bold text-accent">{value}</span>
              <span className="text-sm text-muted">{label}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}
