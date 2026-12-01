import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './cv/cv.css'
import { content, type Lang } from './content'
import { CvPage } from './cv/CvPage'

// cv.html?lang=es|en. Playwright abre esta página y la imprime como cv-es.pdf / cv-en.pdf.
const param = new URLSearchParams(window.location.search).get('lang')
const lang: Lang = param === 'en' ? 'en' : 'es'
document.documentElement.lang = lang

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CvPage t={content[lang]} />
  </StrictMode>,
)
