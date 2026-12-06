import Section from '@/components/layout/Section'
import Button from '@/components/ui/Button'
import { GithubIcon, LinkedinBadge, MailIcon } from '@/components/ui/Icons'
import { profile } from '@/data/profile'
import { useLanguage } from '@/hooks/useLanguage'
import styles from './Contact.module.css'

export default function Contact() {
  const { t } = useLanguage()
  return (
    <Section id="contact" index={5} title={t.contact.title}>
      <p className={styles.text}>{t.contact.text}</p>
      <div className={styles.actions}>
        <Button href={`mailto:${profile.email}`}>
          <MailIcon size={18} /> {t.contact.email}
        </Button>
        <Button variant="ghost" href={profile.linkedin} external>
          <LinkedinBadge /> LinkedIn
        </Button>
        <Button variant="ghost" href={profile.github} external>
          <GithubIcon size={18} /> GitHub
        </Button>
      </div>
    </Section>
  )
}
