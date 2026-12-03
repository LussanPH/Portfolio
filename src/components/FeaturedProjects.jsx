import Section from './Section.jsx'
import ProjectCaseStudy from './ProjectCaseStudy.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { featuredProjects } from '../data/projects.js'

export default function FeaturedProjects() {
  const { t } = useLanguage()

  return (
    <Section id="projetos" eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle}>
      <div className="space-y-6">
        {featuredProjects.map((project) => (
          <ProjectCaseStudy key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
