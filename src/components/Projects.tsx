import { useState } from 'react'
import fstudio from '../assets/fstudio.jpg'
import tsHistorias from '../assets/ts-historias.webp'
import tsLogin from '../assets/ts-login.jpg'
import tsEscribir from '../assets/ts-escribir.webp'
import type { Content, MiniProject, Project } from '../content'
import { Chip, Section, Tag } from './ui'

const shots = {
  fstudio: [{ src: fstudio, alt: 'F·STUDIO: portada de la web' }],
  tostado: [
    { src: tsHistorias, alt: 'Tostado Sánchez: portada del libro de historias' },
    { src: tsLogin, alt: 'Tostado Sánchez: pantalla de acceso' },
    { src: tsEscribir, alt: 'Tostado Sánchez: formulario para escribir una historia' },
  ],
}

export function Projects({ t }: { t: Content }) {
  return (
    <Section id="proyectos" title={t.projects.title} sub={t.projects.sub}>
      <div className="grid gap-3.5 md:grid-cols-2">
        {t.projects.main.map((p) => (
          <ProjectCard key={p.id} project={p} t={t} />
        ))}
      </div>
      <div className="mt-3.5 grid gap-3.5 md:grid-cols-3">
        {t.projects.others.map((m) => (
          <Mini key={m.title} item={m} />
        ))}
      </div>
    </Section>
  )
}

function ProjectCard({ project, t }: { project: Project; t: Content }) {
  const images = shots[project.id]
  const [index, setIndex] = useState(0)
  const go = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length)

  return (
    <article className="flex flex-col overflow-hidden rounded-[14px] border border-line bg-ink-900">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-black">
        <img src={images[index].src} alt={images[index].alt} loading="lazy" className="size-full object-cover object-top" />
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8">
            <div className="flex gap-1.5" role="tablist" aria-label={t.projects.gallery}>
              {images.map((img, i) => (
                <button
                  key={img.alt}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={img.alt}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-teal' : 'w-1.5 bg-white/50 hover:bg-white/80'}`}
                />
              ))}
            </div>
            <div className="flex gap-1.5">
              <ArrowButton label={t.projects.prev} onClick={() => go(-1)} dir="left" />
              <ArrowButton label={t.projects.next} onClick={() => go(1)} dir="right" />
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5 pb-5 pt-4">
        <h3 className="text-[19px] font-bold">{project.title}</h3>
        <p className="text-[15px] text-mute">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
        <div className="mt-auto flex gap-4 pt-2 text-[15px] text-teal">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

function ArrowButton({ label, onClick, dir }: { label: string; onClick: () => void; dir: 'left' | 'right' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-8 place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-black/70"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
        <path d={dir === 'left' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} />
      </svg>
    </button>
  )
}

function Mini({ item }: { item: MiniProject }) {
  return (
    <div className="rounded-xl border border-line px-[18px] py-4">
      <Tag tone={item.kind === 'ai' ? 'ai' : 'teal'}>{item.tag}</Tag>
      <h4 className="mt-2 font-bold">{item.title}</h4>
      <p className="mt-0.5 text-sm text-mute">{item.description}</p>
    </div>
  )
}
