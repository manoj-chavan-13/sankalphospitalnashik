import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { departments, doctors, img, insurers } from '../data'
import { Button, Count, Img, Reveal, wrap } from '../components/ui'
import { Model } from '../components/Three'
import { HomeHero } from '../components/Hero'
import DoctorCard from '../components/DoctorCard'
import { BookBand } from '../components/BookBand'

function Insurers() {
  return (
    <section className="overflow-hidden bg-mist py-10" aria-label={'Cashless insurers: ' + insurers.join(', ')}>
      <p className="mb-6 text-center text-sm text-ink/50">Cashless treatment with leading insurers. Confirm your policy before admission.</p>
      <div aria-hidden="true" className="flex w-max animate-marquee [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">{[0, 1, 2, 3].flatMap((k) => insurers.map((n) => <span key={k + n} className="whitespace-nowrap px-12 font-display text-2xl font-medium text-ink/35">{n}</span>))}</div>
    </section>
  )
}

/* words light up on scroll, with small photos set into the sentence */
const Word = ({ children, i, n, p }) => <motion.span style={{ opacity: useTransform(p, [i / n, (i + 1) / n], [0.12, 1]) }} className="inline-block align-middle">{children}&nbsp;</motion.span>

function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const inline = (k) => <span className="inline-block h-[0.85em] w-[1.8em] overflow-hidden rounded-full align-middle"><Img src={img[k]} alt="" className="h-full w-full" /></span>
  const w = ['We', 'bring', 'advanced', 'technology', inline('theatre'), 'and', 'a', 'human', 'approach', inline('desk'), 'together,', 'so', 'every', 'patient', 'feels', 'informed,', 'calm', 'and', 'cared', 'for.']
  return (
    <section className={`${wrap} py-28 text-center md:py-40`}>
      <p ref={ref} className="mx-auto max-w-5xl font-display text-3xl font-medium leading-snug md:text-6xl md:leading-[1.2]">{w.map((t, i) => <Word key={i} i={i} n={w.length} p={scrollYProgress}>{t}</Word>)}</p>
      <Button to="/about" variant="line" className="mt-12">About the hospital</Button>
    </section>
  )
}

/* cards stack on top of each other while scrolling */
const skins = ['bg-white text-ink', 'bg-ink text-white', 'bg-brand text-white', 'bg-frost text-ink']
function StackCard({ d, i, total, progress }) {
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.025])
  return (
    <div className="[@media(min-width:768px)_and_(min-height:700px)]:sticky" style={{ top: `calc(6.5rem + ${i * 14}px)` }}>
      <motion.article style={{ scale }} className={`mb-10 grid origin-top overflow-hidden rounded-[2.5rem] shadow-[0_-20px_60px_-30px_rgb(11_20_64/.45)] md:min-h-[min(520px,68svh)] md:grid-cols-2 ${skins[i % 4]}`}>
        <div className="flex flex-col justify-between gap-6 p-7 md:p-12">
          <h3 className="text-3xl md:text-5xl">{d.name}</h3>
          <div>
            <p className="text-lg opacity-75">{d.blurb}</p>
            <ul className="mt-5 grid gap-x-6 max-md:hidden sm:grid-cols-2">{d.items.slice(0, 4).map((t) => <li key={t} className="border-t border-current/20 py-2.5 text-sm">{t}</li>)}</ul>
            <Button to={`/departments/${d.slug}`} variant={i % 4 === 1 || i % 4 === 2 ? 'white' : 'blue'} className="mt-6">View department</Button>
          </div>
        </div>
        <div className="group relative order-first h-56 max-md:h-44 overflow-hidden md:order-none md:h-auto"><Img src={img[d.pic]} alt={d.name + ' (stock photo)'} className="absolute inset-0 h-full w-full transition duration-1000 group-hover:scale-110" /></div>
      </motion.article>
    </div>
  )
}
function Departments() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section className={`${wrap} pb-20`}>
      <Reveal><h2 className="mb-14 max-w-3xl text-5xl md:text-7xl">Centres of specialist care</h2></Reveal>
      <div ref={ref} className="rail">{departments.map((d, i) => <StackCard key={d.slug} d={d} i={i} total={departments.length} progress={scrollYProgress} />)}</div>
    </section>
  )
}

const science = [
  ['cells', 'Blood disorders', 'Thalassaemia, sickle cell care and bone marrow transplantation.', 'oncology'],
  ['dna', 'Cancer care', 'Surgical oncology, chemotherapy and radiation oncology consultation.', 'oncology'],
  ['capsule', 'Digestive health', 'Hepatobiliary, laparoscopic and bariatric surgery.', 'gastro'],
]
function Science() {
  return (
    <section className="rounded-[2.5rem] bg-[#060b26] py-28 text-white">
      <div className={wrap}>
        <Reveal><h2 className="max-w-3xl text-5xl md:text-7xl">Care that looks closer</h2></Reveal>
        <div className="rail mt-14 max-md:mt-8 grid gap-5 lg:grid-cols-3">
          {science.map(([m, t, p, slug], i) => (
            <Reveal key={t} delay={i * 0.12}>
              <Link to={`/departments/${slug}`} className="group relative block overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.08] to-transparent transition duration-700 hover:-translate-y-3 hover:border-sky/60">
                <div className="relative h-80 max-md:h-56"><div className="absolute inset-1/4 rounded-full bg-brand/40 blur-[80px] transition duration-700 group-hover:inset-[10%]" /><Model name={m} className="relative h-full w-full" /></div>
                <div className="p-8"><h3 className="text-3xl">{t}</h3><p className="mt-3 text-white/60">{p}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* vertical scroll drives a horizontal gallery */
const places = [['lobby', 'Reception'], ['room', 'Inpatient rooms'], ['theatre2', 'Operating theatres'], ['ward', 'Critical care'], ['tablet', 'Diagnostics']]
function Gallery() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth))
    const o = new ResizeObserver(measure)
    o.observe(track.current); addEventListener('resize', measure); measure()
    return () => { o.disconnect(); removeEventListener('resize', measure) }
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => -v * dist)
  return (
    <section ref={ref} style={{ height: `calc(100svh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16">
        <div className={`${wrap} mb-8 flex w-full flex-wrap items-end justify-between gap-4`}><h2 className="text-4xl md:text-7xl">Inside the hospital</h2><Button to="/facilities" variant="line">All facilities</Button></div>
        <motion.div ref={track} style={{ x }} className="flex w-max gap-5 px-5 md:px-8">
          {places.map(([k, t]) => (
            <figure key={k} className="group relative h-[52svh] w-[80vw] overflow-hidden rounded-[2.5rem] md:w-[48vw]">
              <Img src={img[k]} alt={t + ' (stock photo)'} className="h-full w-full transition duration-1000 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-7 font-display text-3xl text-white">{t}</figcaption>
            </figure>
          ))}
        </motion.div>
        <p className={`${wrap} mt-4 w-full text-xs text-ink/45`}>Representative stock images</p>
      </div>
    </section>
  )
}

function Numbers() {
  const s = [[16672, '+', 'Surgeries performed'], [22, '', 'Years in healthcare'], [12, '', 'Intensive care beds'], [4, '', 'Operating theatres']]
  return (
    <section className={`${wrap} pt-28`}>
      <Reveal><h2 className="max-w-3xl text-4xl md:text-6xl">Experience you can count on</h2></Reveal>
      <div className="mt-14 grid grid-cols-2 gap-y-12 lg:grid-cols-4">{s.map(([n, f, l]) => <div key={l} className="border-t border-ink/20 pr-4 pt-6"><p className="font-display text-5xl font-light md:text-6xl xl:text-7xl"><Count to={n} suffix={f} /></p><p className="mt-3 text-ink/55">{l}</p></div>)}</div>
    </section>
  )
}

function Team() {
  return (
    <section className={`${wrap} py-28`}>
      <div className="flex flex-wrap items-end justify-between gap-6"><Reveal><h2 className="max-w-2xl text-5xl md:text-7xl">The people behind your care</h2></Reveal><Button to="/doctors" variant="line">All {doctors.length} doctors</Button></div>
      <div className="mt-14 grid gap-8 max-md:mt-8 max-md:gap-3 sm:grid-cols-2 lg:grid-cols-4">{doctors.slice(0, 4).map((d, i) => <Reveal key={d.name} delay={i * 0.1} className={i % 2 ? 'lg:mt-14' : ''}><DoctorCard d={d} /></Reveal>)}</div>
    </section>
  )
}

export default function Home() {
  return <><HomeHero /><Insurers /><Statement /><Departments /><Science /><Numbers /><Team /><Gallery /><BookBand /></>
}
