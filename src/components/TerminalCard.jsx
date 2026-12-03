import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { profile } from '../data/profile.js'

const str = (value) => <span className="text-amber-200">"{value}"</span>
const key = (name) => <span className="text-teal-300">"{name}"</span>
const list = (values) =>
  values.map((value, i) => (
    <span key={value}>
      {i > 0 && ', '}
      {str(value)}
    </span>
  ))

export default function TerminalCard() {
  const { t } = useLanguage()
  const { command, keys } = t.terminal
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)

  const lines = [
    <>HTTP/1.1 <span className="text-emerald-300">200 OK</span></>,
    <>{'{'}</>,
    <>  {key(keys.name)}: {str(profile.name)},</>,
    <>  {key(keys.role)}: {str('Full Stack Jr.')},</>,
    <>  {key('backend')}: [{list(['Python', 'FastAPI'])}],</>,
    <>  {key('frontend')}: [{list(['React'])}],</>,
    <>  {key(keys.data)}: [{list(['PostgreSQL', 'pandas'])}],</>,
    <>  {key(keys.ai)}: [{list(['LangChain', 'Whisper'])}],</>,
    <>  {key(keys.available)}: <span className="text-violet-300">true</span></>,
    <>{'}'}</>,
  ]

  // Passos: um por caractere do comando e depois um por linha da resposta.
  const total = command.length + lines.length
  const current = reduced ? total : step

  useEffect(() => {
    if (current >= total) return
    const timer = setTimeout(() => setStep((value) => value + 1), current < command.length ? 40 : 90)
    return () => clearTimeout(timer)
  }, [current, total, command])

  const typed = Math.min(current, command.length)
  const shown = current - typed

  return (
    <figure aria-label={t.hero.terminalLabel} className="min-w-0 overflow-hidden rounded-2xl border border-slate-700 bg-[#0b1020] text-slate-200 shadow-2xl">
      <div className="flex items-center gap-2 border-b border-slate-700 px-4 py-3" aria-hidden="true">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-amber-300" />
        <span className="size-3 rounded-full bg-emerald-400" />
        <span className="ml-2 font-mono text-xs text-slate-400">pedro@portfolio: ~</span>
      </div>
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-xs leading-6 sm:p-5 sm:text-sm">
        <div>
          <span className="text-emerald-300">$ </span>
          {command.slice(0, typed)}
          <span className="cursor text-teal-300" aria-hidden="true">▍</span>
        </div>
        {/* Todas as linhas ocupam espaço desde o início, para o card não pular. */}
        {lines.map((line, i) => (
          <div key={i} className={i < shown ? undefined : 'invisible'}>
            {line}
          </div>
        ))}
      </pre>
    </figure>
  )
}
