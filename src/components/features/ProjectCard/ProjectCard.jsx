import PropTypes from 'prop-types'
import Button from '@/components/ui/Button'
import Pill from '@/components/ui/Pill'
import TagList from '@/components/ui/TagList'
import { GithubIcon } from '@/components/ui/Icons'
import { useLanguage } from '@/hooks/useLanguage'
import { classNames } from '@/utils/classNames'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, number }) {
  const { t } = useLanguage()
  const text = t.projects.items[project.id]

  return (
    <article className={classNames(styles.card, project.wide && styles.wide)}>
      <header className={styles.top}>
        <span className={styles.number}>{String(number).padStart(2, '0')}</span>
        {project.inProgress && <Pill variant="accent">{t.projects.inProgress}</Pill>}
      </header>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.meta}>{text.meta}</p>
      <p className={styles.summary}>{text.summary}</p>
      <TagList tags={project.tech} variant="card" />
      {project.repo && (
        <Button variant="ghost" href={project.repo} external className={styles.cta}>
          <GithubIcon size={18} /> {t.projects.github}
        </Button>
      )}
    </article>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    repo: PropTypes.string,
    wide: PropTypes.bool,
    inProgress: PropTypes.bool,
    tech: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  number: PropTypes.number.isRequired,
}
