import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { doctors, img } from '../data'
import { Button, Count, Img, Words, ease, wrap } from './ui'
import { Model } from './Three'

const slides = [
  { pic: 'team', title: 'Surgery with a steady hand', to: '/departments/orthopaedics' },
  { pic: 'desk', title: 'Doctors who take time to listen', to: '/doctors' },
  { pic: 'child', title: 'Gentle care for little ones', to: '/departments/paediatrics' },
]

export function HomeHero() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const s = slides[i]
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const photoY = useTransform(p, [0, 1], [0, 90])
  const ghost = useTransform(p, [0, 1], ['0%', '-25%'])

  useEffect(() => {
    if (reduce || hold) return
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), 6000)
    return () => clearTimeout(t)
  }, [i, reduce, hold])

  const card = (d) => ({ initial: { opacity: 0, y: 70 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 1.2, ease } })

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-white via-white to-mist pb-10 pt-24 md:pt-28">
      <div className="absolute -left-52 top-10 size-[40rem] animate-liquid bg-sky/20 blur-[100px]" />
      <div className="absolute -right-40 top-40 size-[30rem] animate-liquid bg-brand/15 blur-[100px] [animation-delay:-4s]" />
      <motion.p aria-hidden="true" style={{ x: ghost }} className="pointer-events-none absolute top-20 whitespace-nowrap font-display text-[22vw] font-bold leading-none text-brand/[0.04]">Sankalp Sankalp</motion.p>

      <div className={`${wrap} relative grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]`}>
        <h1 className="text-[clamp(2.8rem,5.6vw,5.2rem)] font-semibold leading-[0.98]">
          <span className="block"><Words text="Trusted specialists" delay={0.3} /></span>
          <span className="block"><Words text="for every" delay={0.5} /><Words text="need." delay={0.65} className="bg-gradient-to-r from-brand to-sky bg-clip-text text-transparent" /></span>
        </h1>
        <motion.div {...card(0.8)} className="lg:pb-3">
          <p className="max-w-md text-lg leading-relaxed text-ink/65">Advanced surgery, critical care and diagnostics under one roof at Mumbai Naka, Nashik.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/contact">Book an appointment</Button>
            <Button to="/departments" variant="line">Our departments</Button>
          </div>
        </motion.div>
      </div>

      <div className={`${wrap} relative mt-8 grid gap-4 lg:h-[clamp(470px,calc(100svh-22rem),580px)] lg:grid-cols-[2.1fr_1fr] lg:grid-rows-[1.45fr_1fr]`}>
        {/* feature photo */}
        <motion.div {...card(0.6)} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
          className="relative h-[440px] overflow-hidden rounded-[2.5rem] bg-ink lg:row-span-2 lg:h-auto">
          <motion.div style={{ y: photoY }} className="absolute -inset-y-24 inset-x-0">
            <AnimatePresence initial={false}>
              <motion.div key={i} className="absolute inset-0" initial={{ clipPath: 'circle(0% at 85% 80%)' }} animate={{ clipPath: 'circle(150% at 85% 80%)' }} exit={{ opacity: 0.99 }} transition={{ duration: 1.5, ease }}>
                <motion.div className="h-full w-full" initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ duration: 7, ease: 'easeOut' }}>
                  <Img src={img[s.pic].replace(/w=\d+/, 'w=1600')} alt={s.title + ' (stock photo)'} className="h-full w-full" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease }} className="flex items-end justify-between gap-6">
                <p className="max-w-md font-display text-3xl font-medium leading-tight md:text-5xl">{s.title}</p>
                <Link to={s.to} aria-label={s.title} className="grid size-16 shrink-0 place-items-center rounded-full bg-white text-ink transition duration-500 hover:rotate-45 hover:bg-brand hover:text-white"><ArrowUpRight /></Link>
              </motion.div>
            </AnimatePresence>
            <div className="mt-7 flex gap-2">{slides.map((x, n) => (
              <button key={x.pic} onClick={() => setI(n)} aria-label={x.title} aria-current={n === i} className="py-2"><span className={`block h-[3px] rounded-full transition-all duration-700 ${n === i ? 'w-16 bg-white' : 'w-7 bg-white/35'}`} /></button>
            ))}</div>
          </div>
        </motion.div>

        {/* 3D card */}
        <motion.div {...card(0.75)} className="relative h-[380px] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4a7dff] via-brand to-[#14329e] text-white lg:h-auto">
          <div className="absolute -right-16 -top-16 size-72 animate-liquid bg-white/15" />
          <Model name="stethoscope" className="absolute inset-x-0 bottom-16 top-4" />
          <Link to="/doctors" className="absolute inset-x-0 bottom-0 flex items-center justify-between p-7">
            <span className="font-display text-2xl">Find your doctor</span><ArrowUpRight />
          </Link>
        </motion.div>

        {/* proof card */}
        <motion.div {...card(0.9)} className="flex flex-col justify-between gap-6 rounded-[2.5rem] bg-ink p-7 text-white">
          <div><p className="font-display text-5xl font-light"><Count to={255321} suffix="+" /></p><p className="mt-1 text-sm text-white/55">outpatients served</p></div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex -space-x-3">{[img.man, img.steth, img.scrubs, img.woman].map((src) => <Img key={src} src={src} alt="" className="size-11 rounded-full border-2 border-ink" />)}</div>
            <Link to="/doctors" className="link-line text-sm">{doctors.length} consultants</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
