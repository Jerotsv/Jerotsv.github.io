import { useEffect } from 'react'
import { content } from './content'
import { useLang } from './lib/lang'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Trajectory } from './components/Trajectory'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'
import { Education } from './components/Education'
import { Footer } from './components/Footer'

export function App() {
  const [lang, setLang] = useLang()
  const t = content[lang]

  useEffect(() => {
    document.title = t.meta.title
  }, [t])

  return (
    <>
      <Nav t={t} lang={lang} onLang={setLang} />
      <main>
        <Hero t={t} lang={lang} />
        <Trajectory t={t} />
        <Projects t={t} />
        <Stack t={t} />
        <Education t={t} />
      </main>
      <Footer t={t} />
    </>
  )
}
