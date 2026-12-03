import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useGithubStats } from '../hooks/useGithubStats.js'
import { profile } from '../data/profile.js'

const COLORS = ['#2dd4bf', '#818cf8', '#fbbf24', '#f472b6', '#94a3b8']

export default function GithubCard() {
  const { lang, t } = useLanguage()
  const { stats, live } = useGithubStats()
  const languages = stats.languages.slice(0, COLORS.length)
  const total = languages.reduce((sum, item) => sum + item.count, 0)
  const date = new Date(stats.lastPush.date).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  return (
    <div className="flex h-full flex-col gap-4">
      <h3 className="flex items-center gap-2 font-semibold">
        <FaGithub className="text-accent" aria-hidden="true" /> {live ? t.github.title : t.github.offline}
      </h3>
      <p className="text-sm text-muted">
        <strong className="font-mono text-2xl text-fg">{stats.publicRepos}</strong> {t.github.repos}
        <span className="mx-2" aria-hidden="true">·</span>
        <strong className="font-mono text-2xl text-fg">{stats.followers}</strong> {t.github.followers}
      </p>
      <div>
        <p className="mb-2 text-xs text-muted">{t.github.languages}</p>
        <div className="flex h-2.5 overflow-hidden rounded-full" aria-hidden="true">
          {languages.map((item, i) => (
            <span key={item.name} style={{ width: `${(item.count / total) * 100}%`, background: COLORS[i] }} />
          ))}
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
          {languages.map((item, i) => (
            <li key={item.name} className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ background: COLORS[i] }} aria-hidden="true" />
              {item.name} ({item.count})
            </li>
          ))}
        </ul>
      </div>
      <p className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <GitCommitHorizontal size={16} aria-hidden="true" /> {t.github.lastPush}:
        <a href={stats.lastPush.url} target="_blank" rel="noreferrer" className="font-mono text-fg hover:text-accent">
          {stats.lastPush.repo}
        </a>
        <span>({date})</span>
      </p>
      <a href={profile.links.github} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
        {t.github.profile} <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  )
}
