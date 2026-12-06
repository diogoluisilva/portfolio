import { DEFAULT_LANG, SUPPORTED_LANGS } from './index.js'

/**
 * Picks the first browser-preferred language we support ("pt-PT" -> "pt").
 * Falls back to English when none matches or the API is unavailable.
 */
export function detectBrowserLanguage() {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const code = String(tag ?? '')
      .toLowerCase()
      .split('-')[0]
    if (SUPPORTED_LANGS.includes(code)) return code
  }
  return DEFAULT_LANG
}
