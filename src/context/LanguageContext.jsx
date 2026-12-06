import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import { SUPPORTED_LANGS, locales } from '@/i18n'
import { detectBrowserLanguage } from '@/i18n/detectLanguage'

const STORAGE_KEY = 'lang'

export const LanguageContext = createContext(null)

/** A saved choice wins; otherwise use the browser language, falling back to English. */
function readInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED_LANGS.includes(saved)) return saved
  } catch {
    /* storage unavailable (private mode, blocked): use the default */
  }
  return detectBrowserLanguage()
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang)

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  // keep <html lang>, the tab title and the meta description in sync
  useEffect(() => {
    const { meta, htmlLang } = locales[lang]
    document.documentElement.lang = htmlLang
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: locales[lang] }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

LanguageProvider.propTypes = { children: PropTypes.node.isRequired }
