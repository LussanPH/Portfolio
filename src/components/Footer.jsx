import { useLanguage } from '../i18n/LanguageContext.jsx'
import { profile } from '../data/profile.js'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="mt-10 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-muted sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.fullName}. {t.footer.built}
        </p>
        <div className="flex gap-4">
          {profile.links.siteSource && (
            <a href={profile.links.siteSource} target="_blank" rel="noreferrer" className="hover:text-accent">
              {t.footer.source}
            </a>
          )}
          <a href="#main" className="hover:text-accent">
            {t.footer.top}
          </a>
        </div>
      </div>
    </footer>
  )
}
