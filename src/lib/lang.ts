import { useCallback, useEffect, useState } from 'react'
import type { Lang } from '../content'

const KEY = 'lang'

function isLang(value: unknown): value is Lang {
  return value === 'es' || value === 'en'
}

/** Orden: ?lang= en la URL, preferencia guardada, idioma del navegador, español. */
export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem(KEY)
    if (isLang(saved)) return saved
  } catch {
    // almacenamiento bloqueado: seguimos con el resto de opciones
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function useLang() {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // sin almacenamiento, el cambio dura solo esta visita
    }
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    window.history.replaceState(null, '', url)
  }, [])

  return [lang, setLang] as const
}
