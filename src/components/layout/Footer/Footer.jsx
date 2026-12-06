import Container from '@/components/layout/Container'
import { useLanguage } from '@/hooks/useLanguage'
import { profile } from '@/data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className={styles.footer}>
      <Container className={styles.row}>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{t.footer.built}</span>
      </Container>
    </footer>
  )
}
