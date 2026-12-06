import Section from '@/components/layout/Section'
import ProjectCard from '@/components/features/ProjectCard'
import { projects } from '@/data/projects'
import { useLanguage } from '@/hooks/useLanguage'
import styles from './Projects.module.css'

export default function Projects() {
  const { t } = useLanguage()
  return (
    <Section id="projects" index={4} title={t.projects.title} intro={t.projects.intro}>
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} number={i + 1} />
        ))}
      </div>
    </Section>
  )
}
