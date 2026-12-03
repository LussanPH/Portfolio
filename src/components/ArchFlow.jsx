import { ChevronRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function ArchFlow({ steps }) {
  const { t, l } = useLanguage()

  return (
    <ol aria-label={t.projects.flow} className="flex flex-wrap items-center gap-y-2">
      {steps.map((step, i) => (
        <li key={l(step)} className="inline-flex items-center">
          <span className="rounded-lg border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs">{l(step)}</span>
          {i < steps.length - 1 && <ChevronRight size={16} className="mx-1 text-muted" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  )
}
