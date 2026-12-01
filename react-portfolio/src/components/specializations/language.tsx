import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, Localized } from './types'

interface DossierLanguageValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  t: (entry: Localized) => string
}

const STORAGE_KEY = 'kinetic-dossier-language'

const DossierLanguageContext = createContext<DossierLanguageValue | null>(null)

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'fr' ? 'fr' : 'en'
  } catch {
    return 'en'
  }
}

export function DossierLanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      return
    }
  }, [lang])

  const toggle = useCallback(() => {
    setLang((current) => (current === 'en' ? 'fr' : 'en'))
  }, [])

  const t = useCallback((entry: Localized) => entry[lang], [lang])

  const value = useMemo(() => ({ lang, setLang, toggle, t }), [lang, toggle, t])

  return <DossierLanguageContext.Provider value={value}>{children}</DossierLanguageContext.Provider>
}

export function useDossierLanguage() {
  const value = useContext(DossierLanguageContext)
  if (!value) throw new Error('useDossierLanguage must be used inside DossierLanguageProvider')
  return value
}
