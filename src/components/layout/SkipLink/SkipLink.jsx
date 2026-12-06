import { useLanguage } from '@/hooks/useLanguage'
import styles from './SkipLink.module.css'

export default function SkipLink() {
  const { t } = useLanguage()
  return (
    <a className={styles.skip} href="#about">
      {t.nav.skip}
    </a>
  )
}
