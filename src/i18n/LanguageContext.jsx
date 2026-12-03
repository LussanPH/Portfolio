import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import pt from './pt.js'
import en from './en.js'

const dictionaries = { pt, en }
const LanguageContext = createContext(null)

function initialLanguage() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
    // armazenamento indisponível: segue com a detecção
  }
  return !navigator.language || navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      t: dictionaries[lang],
      // Resolve campos { pt, en } dos arquivos de dados; strings passam direto.
      l: (field) => (field && typeof field === 'object' && 'pt' in field ? field[lang] : field),
      changeLanguage: (next) => {
        setLang(next)
        try {
          localStorage.setItem('lang', next)
        } catch {
          // preferência não persiste, mas a troca funciona
        }
      },
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
