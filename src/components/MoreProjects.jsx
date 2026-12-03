import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { moreProjects } from '../data/projects.js'
import { profile } from '../data/profile.js'

export default function MoreProjects() {
  const { t, l } = useLanguage()

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <h3 className="text-xl font-bold">{t.projects.more}</h3>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {moreProjects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.08} className="h-full">
            <a
              id={`project-${project.id}`}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="card group flex h-full flex-col transition hover:border-accent"
            >
              <span className="flex items-start justify-between gap-2 font-semibold">
                {l(project.name)}
                <ArrowUpRight size={17} className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
              </span>
              <span className="mt-2 text-sm text-muted">{l(project.description)}</span>
              <span className="mt-auto flex flex-wrap gap-2 pt-4">
                {project.stack.map((item) => (
                  <span key={item} className="chip">{item}</span>
                ))}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
      <a href={`${profile.links.github}?tab=repositories`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
        {t.projects.all} <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  )
}
