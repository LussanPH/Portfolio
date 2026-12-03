import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import ArchFlow from './ArchFlow.jsx'
import Reveal from './Reveal.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function ProjectCaseStudy({ project }) {
  const { t, l } = useLanguage()
  const name = l(project.name)

  return (
    <Reveal>
      <article id={`project-${project.id}`} className="card sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="chip !text-accent">{l(project.badge)}</span>
            <h3 className="mt-3 text-2xl font-bold">{name}</h3>
            <p className="text-muted">{l(project.tagline)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.links.map(({ type, url }) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label={`${t.projects[type]}: ${name}`}>
                {type === 'code' ? <FaGithub aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
                {t.projects[type]}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <ArchFlow steps={project.flow} />
        </div>

        <dl className="mt-6 grid gap-5 md:grid-cols-3">
          {['problem', 'solution', 'result'].map((part) => (
            <div key={part} className="border-t-2 border-line pt-3">
              <dt className="font-mono text-sm text-accent">{t.projects[part]}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{l(project[part])}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 text-sm">
          <strong>{t.projects.role}:</strong> <span className="text-muted">{l(project.role)}</span>
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="chip">{item}</li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}
