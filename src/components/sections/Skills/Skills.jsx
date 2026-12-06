import Section from '@/components/layout/Section'
import TagList from '@/components/ui/TagList'
import { mainSkills, otherSkills } from '@/data/profile'
import { useLanguage } from '@/hooks/useLanguage'
import styles from './Skills.module.css'

export default function Skills() {
  const { t } = useLanguage()
  return (
    <Section id="skills" index={2} title={t.skills.title}>
      <div className={styles.groups}>
        <div>
          <h3 className={styles.label}>{t.skills.main}</h3>
          <TagList tags={mainSkills} variant="main" />
        </div>
        <div>
          <h3 className={styles.label}>{t.skills.also}</h3>
          <TagList tags={otherSkills} />
        </div>
        <div>
          <h3 className={styles.label}>{t.skills.soft}</h3>
          <TagList tags={t.skills.softItems} variant="soft" />
        </div>
      </div>
    </Section>
  )
}
