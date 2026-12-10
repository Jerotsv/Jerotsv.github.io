import { useId, useState } from 'react'
import sombraRuta from '../assets/sombra-ruta.webp'
import sombraNav from '../assets/sombra-navegacion.webp'
import sombraSevilla from '../assets/sombra-sevilla.webp'
import tomaAhora from '../assets/toma-ahora.webp'
import tomaPastillero from '../assets/toma-pastillero.webp'
import tomaNoche from '../assets/toma-noche.webp'
import fstudio from '../assets/fstudio.webp'
import tsHistorias from '../assets/ts-historias.webp'
import tsLogin from '../assets/ts-login.webp'
import tsEscribir from '../assets/ts-escribir.webp'
import type { Content, MiniProject, Project } from '../content'
import { btnPrimary, Chip, Section, Tag } from './ui'

/** Capturas de cada proyecto; sus textos alternativos están en content.ts (shots), en cada idioma. */
const SHOTS: Record<Project['id'], string[]> = {
  sombra: [sombraRuta, sombraNav, sombraSevilla],
  toma: [tomaAhora, tomaPastillero, tomaNoche],
  fstudio: [fstudio],
  tostado: [tsHistorias, tsLogin, tsEscribir],
}
const imagesOf = (p: Project) => SHOTS[p.id].map((src, i) => ({ src, alt: p.shots[i] }))

export function Projects({ t }: { t: Content }) {
  return (
    <Section id="proyectos" title={t.projects.title}>
      <div className="grid gap-3.5 md:grid-cols-2">
        {t.projects.main.map((p) =>
          p.caseStudy ? <FeaturedCard key={p.id} project={p} /> : <ProjectCard key={p.id} project={p} t={t} />,
        )}
      </div>
      <div className="mt-3.5 grid gap-3.5 md:grid-cols-3">
        {t.projects.others.map((m) => (
          <Mini key={m.title} item={m} />
        ))}
      </div>
    </Section>
  )
}

/**
 * Proyecto destacado (Sombra, Toma a toma): ocupa todo el ancho, enseña las capturas de móvil a la vez
 * y tiene un caso de estudio desplegable.
 */
function FeaturedCard({ project }: { project: Project }) {
  const images = imagesOf(project)
  const cs = project.caseStudy!
  const [open, setOpen] = useState(false)
  const titleId = useId()
  const panelId = useId()

  return (
    <article aria-labelledby={titleId} className="overflow-hidden rounded-[14px] border border-line bg-ink-900 md:col-span-2">
      <div className="grid md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col gap-2 px-5 pb-5 pt-5 md:px-7 md:py-7">
          <h3 id={titleId} className="text-[26px] font-bold tracking-tight">{project.title}</h3>
          <p className="max-w-[52ch] text-[15px] text-mute">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 text-[15px]">
            {project.links.map((l, i) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener" className={i === 0 ? btnPrimary : 'text-teal underline-offset-4 hover:underline'}>
                {l.label}
              </a>
            ))}
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 text-fg underline-offset-4 hover:underline"
            >
              {cs.open}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto border-t border-line bg-ink-950 px-5 py-5 [scrollbar-width:none] md:border-l md:border-t-0 md:px-6">
          {images.map((img) => (
            <img
              key={img.alt}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              width={390}
              height={844}
              className="h-[300px] w-auto shrink-0 rounded-[18px] border border-line md:h-[340px]"
            />
          ))}
        </div>
      </div>
      {/* Siempre en la página (oculto si está cerrado): así aria-controls apunta a algo que existe. */}
      <div id={panelId} hidden={!open} className="grid gap-x-10 gap-y-6 border-t border-line px-5 py-6 md:grid-cols-2 md:px-7">
          {cs.sections.map((s) => (
            <section key={s.h}>
              <h4 className="font-bold">{s.h}</h4>
              {s.p.length === 1 ? (
                <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{s.p[0]}</p>
              ) : (
                <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-mute marker:text-teal">
                  {s.p.map((x) => <li key={x}>{x}</li>)}
                </ul>
              )}
            </section>
          ))}
      </div>
    </article>
  )
}

function ProjectCard({ project, t }: { project: Project; t: Content }) {
  const images = imagesOf(project)
  const [index, setIndex] = useState(0)
  const go = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length)
  const titleId = useId()

  return (
    <article aria-labelledby={titleId} className="flex flex-col overflow-hidden rounded-[14px] border border-line bg-ink-900">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-black">
        <img src={images[index].src} alt={images[index].alt} loading="lazy" className="size-full object-cover object-top" />
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8">
            <div className="flex" role="group" aria-label={t.projects.gallery}>
              {images.map((img, i) => (
                <button
                  key={img.alt}
                  type="button"
                  aria-current={i === index ? 'true' : undefined}
                  aria-label={img.alt}
                  onClick={() => setIndex(i)}
                  className="group grid h-6 min-w-6 place-items-center px-0.5"
                >
                  {/* El punto es pequeño, pero la zona que se puede pulsar mide 24 px. */}
                  <span aria-hidden="true" className={`block h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-teal' : 'w-1.5 bg-white/50 group-hover:bg-white/80'}`} />
                </button>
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
        <h3 id={titleId} className="text-[19px] font-bold">{project.title}</h3>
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
      <h3 className="mt-2 font-bold">{item.title}</h3>
      <p className="mt-0.5 text-sm text-mute">{item.description}</p>
    </div>
  )
}
