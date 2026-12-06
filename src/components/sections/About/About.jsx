import Section from '@/components/layout/Section'
import { useLanguage } from '@/hooks/useLanguage'
import styles from './About.module.css'

export default function About() {
  const { t } = useLanguage()
  return (
    <Section id="about" index={1} title={t.about.title}>
      <div className={styles.grid}>
        <div className={styles.text}>
          {t.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className={styles.facts}>
          {t.about.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
