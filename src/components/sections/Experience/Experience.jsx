import Section from '@/components/layout/Section'
import { useLanguage } from '@/hooks/useLanguage'
import styles from './Experience.module.css'

export default function Experience() {
  const { t } = useLanguage()
  return (
    <Section id="experience" index={3} title={t.experience.title}>
      <ol className={styles.timeline}>
        {t.experience.items.map((item) => (
          <li key={item.title} className={styles.item}>
            <p className={styles.when}>{item.when}</p>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.place}>{item.place}</p>
            {item.text && <p className={styles.text}>{item.text}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}
