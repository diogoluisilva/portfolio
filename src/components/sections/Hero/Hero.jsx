import Button from '@/components/ui/Button'
import Pill from '@/components/ui/Pill'
import Container from '@/components/layout/Container'
import { GithubIcon, LinkedinBadge } from '@/components/ui/Icons'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { useLanguage } from '@/hooks/useLanguage'
import HeroBackground from './HeroBackground.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useLanguage()
  const { stats } = t.hero
  const items = [
    stats.graduation,
    stats.internship,
    { value: String(projects.length), label: stats.projects.label },
  ]

  return (
    <section id="top" className={styles.hero}>
      <HeroBackground className={styles.bg} />
      <Container className={styles.content}>
        <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
        <h1 className={styles.name}>{profile.name}</h1>
        <div className={styles.status}>
          <Pill variant="accent">{t.hero.status}</Pill>
        </div>
        <p className={styles.lead}>{t.hero.lead}</p>

        <div className={styles.actions}>
          <Button href="#projects">{t.hero.cta}</Button>
          <Button variant="ghost" href={profile.github} external>
            <GithubIcon size={18} /> GitHub
          </Button>
          <Button variant="ghost" href={profile.linkedin} external>
            <LinkedinBadge /> LinkedIn
          </Button>
        </div>

        <dl className={styles.stats}>
          {items.map((item) => (
            <div key={item.label} className={styles.stat}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
