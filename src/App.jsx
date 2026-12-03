import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import StatsStrip from './components/StatsStrip.jsx'
import About from './components/About.jsx'
import SkillsBento from './components/SkillsBento.jsx'
import FeaturedProjects from './components/FeaturedProjects.jsx'
import MoreProjects from './components/MoreProjects.jsx'
import ExperienceTimeline from './components/ExperienceTimeline.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useLanguage } from './i18n/LanguageContext.jsx'

export default function App() {
  const { t } = useLanguage()

  return (
    <>
      <a href="#main" className="btn btn-primary fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">
        {t.skip}
      </a>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <StatsStrip />
        <About />
        <SkillsBento />
        <FeaturedProjects />
        <MoreProjects />
        <ExperienceTimeline />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
