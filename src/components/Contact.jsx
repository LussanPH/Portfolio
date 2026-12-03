import { Download } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import ContactForm from './ContactForm.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <Section id="contato" eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle}>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Reveal className="card sm:p-8">
          <ContactForm />
        </Reveal>
        <Reveal className="card flex flex-col gap-3" delay={0.1}>
          <h3 className="font-semibold">{t.contact.elsewhere}</h3>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost !justify-start">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost !justify-start">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
          <a href={profile.cv} download className="btn btn-ghost !justify-start">
            <Download size={16} aria-hidden="true" /> {t.nav.cv}
          </a>
        </Reveal>
      </div>
    </Section>
  )
}
