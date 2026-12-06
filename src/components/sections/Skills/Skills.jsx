import Section from '@/components/layout/Section'
import TagList from '@/components/ui/TagList'
import { mainSkills, skillGroups } from '@/data/profile'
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

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <div key={group.id}>
              <h3 className={styles.label}>{t.skills.groups[group.id]}</h3>
              <TagList tags={group.items} />
            </div>
          ))}
        </div>

        <div>
          <h3 className={styles.label}>{t.skills.soft}</h3>
          <TagList tags={t.skills.softItems} variant="soft" />
        </div>
      </div>
    </Section>
  )
}
