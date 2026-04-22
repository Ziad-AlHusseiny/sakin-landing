import type { Lang, MessageKey } from '@/i18n/strings'
import { translate } from '@/i18n/strings'
import * as React from 'react'

const STORAGE_KEY = 'sakin-lang'

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: MessageKey) => string
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null
    return saved === 'en' || saved === 'ar' ? saved : 'en'
  })

  const setLang = React.useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  React.useEffect(() => {
    document.documentElement.lang = nextHtmlLang(lang)
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const t = React.useCallback(
    (key: MessageKey) => translate(lang, key),
    [lang],
  )

  const value = React.useMemo(
    () => ({ lang, setLang, t }),
    [lang, setLang, t],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

function nextHtmlLang(lang: Lang): string {
  return lang === 'ar' ? 'ar' : 'en'
}

/** Colocated hook for this provider; consumers import from `@/i18n/language-context`. */
// eslint-disable-next-line react-refresh/only-export-components -- hook paired with provider
export function useLanguage(): LanguageContextValue {
  const ctx = React.useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
