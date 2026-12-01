import { useEffect, useState } from 'react'
import { contact, type Content } from '../content'
import { btnGhost } from './ui'

/**
 * Abre el programa de correo (mailto) y, por si el visitante no tiene uno configurado
 * (muy habitual: usa Gmail u Outlook en el navegador), copia el email y lo muestra en un aviso.
 */
export function ContactButton({ t }: { t: Content }) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!shown) return
    const timer = setTimeout(() => setShown(false), 6000)
    return () => clearTimeout(timer)
  }, [shown])

  const onClick = () => {
    navigator.clipboard?.writeText(contact.email).catch(() => {})
    setShown(true)
  }

  return (
    <>
      <a href={`mailto:${contact.email}`} className={btnGhost} onClick={onClick}>
        {t.hero.write}
      </a>
      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-x-4 bottom-5 z-20 mx-auto max-w-md rounded-xl border border-teal-deep bg-ink-900 px-4 py-3 text-[15px] shadow-lg transition-all duration-200 motion-reduce:transition-none sm:inset-x-auto sm:right-6 ${
          shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        {shown && (
          <>
            <p className="font-medium text-fg">{t.hero.copied}</p>
            <p className="mt-0.5 text-mute">
              <a href={`mailto:${contact.email}`} className="text-teal underline-offset-4 hover:underline">
                {contact.email}
              </a>{' '}
              · {t.hero.copiedHint}
            </p>
          </>
        )}
      </div>
    </>
  )
}
