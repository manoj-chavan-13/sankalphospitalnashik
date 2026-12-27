import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Img, Photo, Reveal, ease, wrap } from './ui'

export const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

export const Grad = ({ children, light }) => <span className={`bg-gradient-to-r bg-clip-text text-transparent ${light ? 'from-sky to-white' : 'from-brand to-sky'}`}>{children}</span>

export function Heading({ label, title, text, center, light, className = '' }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {label && <p className={`mb-4 inline-flex items-center gap-3 text-sm font-semibold ${light ? 'text-sky' : 'text-brand'}`}><span className="h-px w-10 bg-current" />{label}</p>}
      <h2 className="text-4xl leading-[1.05] md:text-6xl">{title}</h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/65' : 'text-ink/65'}`}>{text}</p>}
    </Reveal>
  )
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="space-y-3">{items.map(([q, a], i) => (
      <div key={q} className={`rounded-3xl bg-white transition-shadow duration-500 ${open === i ? 'shadow-[0_30px_60px_-35px_rgb(43_99_246/.55)]' : ''}`}>
        <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left font-display text-lg font-semibold md:px-8 md:text-2xl">
          {q}<span className={`grid size-10 shrink-0 place-items-center rounded-full transition duration-500 ${open === i ? 'rotate-45 bg-brand text-white' : 'bg-frost text-brand'}`}><Plus size={18} /></span>
        </button>
        <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden"><p className="max-w-2xl px-6 pb-7 text-lg leading-relaxed text-ink/65 md:px-8">{a}</p></motion.div>}</AnimatePresence>
      </div>
    ))}</div>
  )
}

export function Steps({ items, title, label, text }) {
  return (
    <section className="rounded-[2.5rem] bg-[#060b26] py-24 text-white md:py-32">
      <div className={wrap}>
        <Heading light label={label} title={title} text={text} />
        <ol className="rail relative mt-16 max-md:mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map(([t, p], i) => (
            <li key={t}><Reveal delay={i * 0.1} className="group h-full rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.09] to-transparent p-7 transition duration-700 hover:-translate-y-2 hover:border-sky/60">
              <span className="grid size-14 place-items-center rounded-full bg-brand font-display text-xl font-semibold transition duration-700 group-hover:rotate-[360deg]">{i + 1}</span>
              <h3 className="mt-10 text-2xl">{t}</h3><p className="mt-3 leading-relaxed text-white/60">{p}</p>
            </Reveal></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* two photos drifting in opposite directions */
export function PhotoStrip({ items }) {
  return (
    <div className="overflow-hidden py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-5 [animation-duration:60s]">
        {[...items, ...items].map((src, i) => <Img key={i} src={src} alt="" className={`h-56 w-80 shrink-0 rounded-[2rem] md:h-72 md:w-[27rem] ${i % 2 ? 'mt-8' : ''}`} />)}
      </div>
    </div>
  )
}

export function Bento({ items }) {
  const spans = ['max-md:col-span-2 md:col-span-4 md:row-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-3', 'md:col-span-3']
  return (
    <div className="mt-14 grid auto-rows-[260px] gap-4 max-md:mt-8 max-md:auto-rows-[160px] max-md:grid-cols-2 max-md:gap-3 md:grid-cols-6">
      {items.map(([src, t], i) => (
        <Reveal key={t} delay={i * 0.07} className={`group relative overflow-hidden rounded-[2rem] ${spans[i % 5]}`}>
          <Img src={src} alt={t + ' (stock photo)'} className="h-full w-full transition duration-1000 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <p className="absolute bottom-0 p-6 font-display text-2xl text-white max-md:p-4 max-md:text-lg">{t}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function Split({ src, alt, flip, children, badge }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={`relative ${flip ? 'lg:order-2' : ''}`}>
        <Photo src={src} alt={alt} className="h-[380px] rounded-[2.5rem] max-md:h-[270px] md:h-[540px]" />
        {badge && <div className={`absolute -bottom-6 animate-float rounded-3xl bg-white/95 px-6 py-5 shadow-[0_30px_60px_-25px_rgb(11_20_64/.45)] backdrop-blur ${flip ? 'left-5' : 'right-5'}`}>{badge}</div>}
      </div>
      <Reveal>{children}</Reveal>
    </div>
  )
}
