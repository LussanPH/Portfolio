import { useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useTheme } from '../hooks/useTheme.js'
import { profile } from '../data/profile.js'

const SECTIONS = [
  ['sobre', 'about'],
  ['skills', 'skills'],
  ['projetos', 'projects'],
  ['experiencia', 'experience'],
  ['contato', 'contact'],
]

export default function Navbar() {
  const { lang, t, changeLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  const links = SECTIONS.map(([id, key]) => (
    <li key={id}>
      <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 text-sm text-muted transition hover:text-accent">
        {t.nav[key]}
      </a>
    </li>
  ))

  const cvButton = (
    <a href={profile.cv} download className="btn btn-primary">
      <Download size={16} aria-hidden="true" /> {t.nav.cv}
    </a>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label={t.nav.main} className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#main" className="font-mono text-lg font-bold text-accent" aria-label={`PL — ${profile.name}`}>
          &lt;PL /&gt;
        </a>
        <ul className="hidden items-center gap-7 lg:flex">{links}</ul>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={t.nav.language} className="flex rounded-xl border border-line p-0.5 font-mono text-xs">
            {['pt', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => changeLanguage(code)}
                aria-pressed={lang === code}
                className="cursor-pointer rounded-lg px-2.5 py-1.5 uppercase text-muted aria-pressed:bg-accent aria-pressed:text-accent-fg"
              >
                {code}
              </button>
            ))}
          </div>
          <button type="button" onClick={toggleTheme} aria-label={t.nav.theme} className="btn btn-ghost !px-2.5">
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          <div className="hidden sm:block">{cvButton}</div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            className="btn btn-ghost !px-2.5 lg:!hidden"
          >
            {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg px-4 py-3 lg:hidden">
          <ul>{links}</ul>
          <div className="mt-2 sm:hidden">{cvButton}</div>
        </div>
      )}
    </header>
  )
}
