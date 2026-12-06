import { useCallback, useState } from 'react'
import Container from '@/components/layout/Container'
import Logo from '@/components/ui/Logo'
import LanguageSwitcher from '@/components/features/LanguageSwitcher'
import { SECTION_IDS } from '@/data/sections'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useEscapeKey } from '@/hooks/useEscapeKey'
import { useLanguage } from '@/hooks/useLanguage'
import { classNames } from '@/utils/classNames'
import styles from './Header.module.css'

export default function Header() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useEscapeKey(menuOpen, closeMenu)

  return (
    <header className={styles.header}>
      <Container className={styles.bar}>
        <a className={styles.brand} href="#top" aria-label={t.nav.home}>
          <Logo className={styles.logo} />
          Diogo Silva
        </a>

        <nav
          id="main-nav"
          className={classNames(styles.nav, menuOpen && styles.open)}
          aria-label={t.nav.main}
        >
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={classNames(styles.link, active === id && styles.current)}
              aria-current={active === id ? 'true' : undefined}
              onClick={closeMenu}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className={styles.tools}>
          <LanguageSwitcher />
          <button
            type="button"
            className={styles.burger}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </Container>
    </header>
  )
}
