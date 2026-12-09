// GoatCounter: analítica sin cookies. Solo se carga si existe VITE_GOATCOUNTER_CODE
// (el subdominio de tu cuenta, por ejemplo "jerotsv" para jerotsv.goatcounter.com).

declare global {
  interface Window {
    goatcounter?: { count?: (opts: { path: string; title?: string; event?: boolean }) => void }
  }
}

const code = import.meta.env.VITE_GOATCOUNTER_CODE as string | undefined
/** El código es un subdominio: solo letras, números y guiones (nada que pueda cambiar la dirección). */
export const validCode = (c: string | undefined): c is string => !!c && /^[a-z0-9-]{1,63}$/i.test(c)
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/

export function loadAnalytics() {
  if (!validCode(code) || LOCAL.test(window.location.hostname)) return
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://gc.zgo.at/count.js'
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`
  document.head.appendChild(s)
}

/** Registra un evento, por ejemplo la descarga del CV. */
export function track(event: string) {
  window.goatcounter?.count?.({ path: event, title: event, event: true })
}
