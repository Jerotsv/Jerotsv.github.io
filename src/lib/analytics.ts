// GoatCounter: analítica sin cookies. Solo se carga si existe VITE_GOATCOUNTER_CODE
// (el subdominio de tu cuenta, por ejemplo "jerotsv" para jerotsv.goatcounter.com).

declare global {
  interface Window {
    goatcounter?: { count?: (opts: { path: string; title?: string; event?: boolean }) => void }
  }
}

const code = import.meta.env.VITE_GOATCOUNTER_CODE as string | undefined

export function loadAnalytics() {
  if (!code || window.location.hostname === 'localhost') return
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
