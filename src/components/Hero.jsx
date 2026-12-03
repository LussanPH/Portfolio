import { ArrowRight, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import TerminalCard from './TerminalCard.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { profile } from '../data/profile.js'

export default function Hero() {
  const { t, l } = useLanguage()

  return (
    <div className="hero-glow">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-14 pt-28 sm:px-6 sm:pt-36 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              {t.hero.available}
            </span>
            <span className="inline-flex items-center gap-1 text-muted">
              <MapPin size={14} aria-hidden="true" /> {profile.location}
            </span>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <img
              src={profile.avatar}
              alt={t.hero.avatarAlt}
              width="80"
              height="80"
              className="size-16 rounded-2xl border border-line object-cover sm:size-20"
            />
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{profile.name}</h1>
          </div>

          <p className="mt-5 text-xl font-semibold text-accent sm:text-2xl">{l(profile.role)}</p>
          <p className="mt-4 max-w-xl text-lg text-muted">{l(profile.headline)}</p>
          <p className="mt-4 font-mono text-sm text-muted">
            {t.hero.now} <span className="text-fg">{profile.now.join(' · ')}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projetos" className="btn btn-primary">
              {t.hero.projects} <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contato" className="btn btn-ghost">
              {t.hero.contact}
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn btn-ghost !px-3">
              <FaGithub size={18} aria-hidden="true" />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn btn-ghost !px-3">
              <FaLinkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <TerminalCard />
      </div>
    </div>
  )
}
