import { SUPPORTED_LANGS } from '@/i18n'
import { useLanguage } from '@/hooks/useLanguage'
import { classNames } from '@/utils/classNames'
import styles from './LanguageSwitcher.module.css'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()
  return (
    <div className={styles.switcher} role="group" aria-label={t.nav.language}>
      {SUPPORTED_LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={classNames(styles.option, code === lang && styles.active)}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
