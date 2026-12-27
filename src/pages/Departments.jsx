import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Siren } from 'lucide-react'
import { departments, doctors, hospital, img, moreSpecialities, tel } from '../data'
import { deptContent, journey, pic, symptoms } from '../content'
import { Button, Img, Photo, Reveal, Words, ease, wrap } from '../components/ui'
import { Faq, Grad, Heading, PhotoStrip, Split, Steps, goTo } from '../components/sections'
import { Model } from '../components/Three'
import DoctorCard from '../components/DoctorCard'
import { BookBand } from '../components/BookBand'

const art = { orthopaedics: 'stethoscope', oncology: 'cells', gastro: 'capsule', urology: 'dna', paediatrics: 'stethoscope', plastic: 'dna', gynaecology: 'dna' }
const photo = (slug, i = 0) => pic[deptContent[slug].photos[i]]

/* hovering a department name changes the whole backdrop */
function IndexHero() {
  const [on, setOn] = useState(0)
  const d = departments[on]
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-ink pb-16 pt-28 text-white">
      <AnimatePresence initial={false}>
        <motion.div key={d.slug} className="absolute inset-0" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease }}>
          <Img src={photo(d.slug)} alt="" className="h-full w-full" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#050a24] via-[#08103a]/85 to-[#0b1440]/35" />
      <div className="absolute -right-40 -top-40 size-[640px] animate-liquid bg-brand/30 blur-[120px]" />
      <div className={`${wrap} relative grid w-full items-end gap-12 lg:grid-cols-[1.2fr_1fr]`}>
        <div>
          <h1 className="text-[clamp(2.8rem,6.4vw,5.8rem)] font-semibold leading-[1]"><Words text="Seven centres." delay={0.3} /><br /><Words text="One campus." delay={0.55} className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent" /></h1>
          <p className="mt-6 max-w-lg text-lg text-white/70">Choose a department to see what it treats, who you will meet and what to expect.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button to="/contact" variant="white">Book an appointment</Button><button onClick={() => goTo('finder')} className="liquid rounded-full px-7 py-4 text-sm font-semibold ring-1 ring-white">Not sure where to go?</button></div>
        </div>
        <ul>{departments.map((x, i) => (
          <motion.li key={x.slug} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.07, duration: 0.8, ease }}>
            <Link to={`/departments/${x.slug}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={`flex items-center justify-between gap-4 border-b border-white/20 py-3.5 font-display text-xl transition-all duration-500 md:text-2xl ${on === i ? 'pl-4 text-white' : 'text-white/55'}`}>
              {x.name}<ArrowUpRight className={`shrink-0 transition duration-500 ${on === i ? 'rotate-45 text-sky' : ''}`} />
            </Link>
          </motion.li>
        ))}</ul>
      </div>
    </section>
  )
}

function Finder() {
  const [s, setS] = useState(0)
  const d = departments.find((x) => x.slug === symptoms[s][1])
  return (
    <section id="finder" className={`${wrap} scroll-mt-24 py-24`}>
      <Heading center label="Department finder" title="What brings you in?" text="Pick the closest match. This is a starting point, not a diagnosis." />
      <div className="chips mt-10 flex flex-wrap justify-center gap-3">{symptoms.map(([t], i) => <button key={t} aria-pressed={s === i} onClick={() => setS(i)} className={`rounded-full px-6 py-3 text-sm font-semibold transition duration-500 ${s === i ? 'bg-brand text-white shadow-[0_15px_30px_-12px_rgb(43_99_246/.8)]' : 'bg-white hover:bg-frost'}`}>{t}</button>)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={d.slug} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease }} className="mt-10 grid overflow-hidden rounded-[2.5rem] bg-white md:grid-cols-2">
          <Img src={photo(d.slug, 1)} alt={d.name + ' (stock photo)'} className="h-64 w-full md:h-full md:min-h-[380px]" />
          <div className="p-8 md:p-12"><h3 className="text-3xl md:text-4xl">{d.name}</h3><p className="mt-4 text-lg text-ink/65">{deptContent[d.slug].lead}</p><Button to={`/departments/${d.slug}`} className="mt-8">See this department</Button></div>
        </motion.div>
      </AnimatePresence>
      <p className="mt-6 flex items-center justify-center gap-3 text-center text-sm text-ink/60"><Siren size={18} className="shrink-0 text-brand" /><span>Chest pain, heavy bleeding, breathing trouble or a serious injury? Call <a className="font-semibold text-brand" href={tel(hospital.phones[0])}>{hospital.phones[0]}</a> or come straight in.</span></p>
    </section>
  )
}

export function Departments() {
  return (
    <>
      <IndexHero />
      <Finder />
      <section className={`${wrap} space-y-28 pb-28`}>
        {departments.map((d, i) => (
          <Split key={d.slug} flip={i % 2 === 1} src={photo(d.slug, 2)} alt={d.name + ' (stock photo)'} badge={<p className="font-display text-lg font-semibold">{d.doctors.length ? d.doctors.length + (d.doctors.length > 1 ? ' consultants' : ' consultant') : 'Call for timings'}</p>}>
            <Heading label={deptContent[d.slug].tagline} title={d.name} text={deptContent[d.slug].lead} />
            <ul className="mt-7 grid gap-x-6 max-md:hidden sm:grid-cols-2">{d.items.map((t) => <li key={t} className="flex items-center gap-3 border-b border-ink/10 py-3 text-sm"><Check size={16} className="shrink-0 text-brand" />{t}</li>)}</ul>
            <Button to={`/departments/${d.slug}`} variant="line" className="mt-8">Explore department</Button>
          </Split>
        ))}
      </section>
      <section className="rounded-[2.5rem] bg-[#060b26] py-24 text-white"><div className={wrap}>
        <Heading light label="Also available" title="Further specialities" text="Ask the front desk which consultant visits and when." />
        <ul className="mt-12 grid gap-3 max-md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">{moreSpecialities.map((s) => <li key={s} className="liquid rounded-3xl border border-white/10 px-6 py-7 font-display text-xl max-md:px-4 max-md:py-5 max-md:text-base transition-colors duration-500 before:!bg-brand">{s}</li>)}</ul>
      </div></section>
      <BookBand />
    </>
  )
}

function DetailHero({ d, c }) {
  const rise = (delay) => ({ initial: { opacity: 0, y: 50 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 1, ease } })
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#050a24] via-[#0b1440] to-[#1c3a99] pb-20 pt-28 text-white md:pt-36">
      <div className="absolute -left-40 top-20 size-[34rem] animate-liquid bg-brand/30 blur-[110px]" />
      <p aria-hidden="true" className="pointer-events-none absolute bottom-0 whitespace-nowrap font-display text-[16vw] font-bold leading-none text-white/[0.04]">{d.name.split(' ')[0]}</p>
      <div className={`${wrap} relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]`}>
        <div>
          <motion.p {...rise(0.2)} className="text-sm text-white/55"><Link to="/departments" className="link-line">Departments</Link> / {d.name}</motion.p>
          <h1 className="mt-6 text-[clamp(2.6rem,5.6vw,5.2rem)] font-semibold leading-[1]"><Words text={d.name} delay={0.3} /></h1>
          <motion.p {...rise(0.6)} className="mt-6 font-display text-2xl md:text-3xl"><Grad light>{c.tagline}</Grad></motion.p>
          <motion.p {...rise(0.7)} className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">{c.lead}</motion.p>
          <motion.div {...rise(0.8)} className="mt-8 flex flex-wrap gap-3"><Button to="/contact" variant="white">Book a consultation</Button><button onClick={() => goTo('treatments')} className="liquid rounded-full px-7 py-4 text-sm font-semibold ring-1 ring-white">View treatments</button></motion.div>
        </div>
        <motion.div {...rise(0.5)} className="relative h-[440px] max-md:h-[340px] md:h-[580px]">
          <div className="h-full overflow-hidden rounded-t-[16rem] rounded-b-[2.5rem] border border-white/15"><Img src={photo(d.slug)} alt={d.name + ' (stock photo)'} className="h-full w-full" /></div>
          <div className="absolute -bottom-6 -left-3 size-44 animate-float overflow-hidden rounded-[2rem] border border-white/25 bg-white/10 backdrop-blur-xl md:-left-10 md:size-56"><Model name={art[d.slug]} className="h-full w-full" /></div>
        </motion.div>
      </div>
    </section>
  )
}

export function Department() {
  const d = departments.find((x) => x.slug === useParams().slug)
  if (!d) return <Navigate to="/departments" replace />
  const c = deptContent[d.slug]
  const team = doctors.filter((x) => d.doctors.includes(x.name))
  return (
    <>
      <DetailHero d={d} c={c} />
      <section className={`${wrap} py-24 md:py-32`}>
        <Split src={photo(d.slug, 1)} alt={d.name + ' care (stock photo)'}>
          <Heading label="About the department" title="Care that starts with understanding" text={c.about} />
          <h3 className="mt-10 text-xl">Conditions we look at</h3>
          <ul className="mt-5 flex flex-wrap gap-3">{c.conditions.map((t) => <li key={t} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold ring-1 ring-ink/10">{t}</li>)}</ul>
        </Split>
      </section>

      <section id="treatments" className={`${wrap} scroll-mt-24 pb-24`}>
        <Heading label="Treatments and services" title="What we offer" />
        <div className="rail mt-12 max-md:mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{d.items.map((t, i) => (
          <Reveal key={t} delay={(i % 3) * 0.08} className="group relative h-full overflow-hidden rounded-[2rem] bg-white p-8 transition-colors duration-700 hover:bg-ink hover:text-white">
            <div className="absolute -right-12 -top-12 size-40 animate-liquid bg-brand/10 transition duration-700 group-hover:scale-150 group-hover:bg-brand/50" />
            <p className="relative font-display text-5xl font-light text-brand/40">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="relative mt-8 text-2xl">{t}</h3><p className="relative mt-3 leading-relaxed opacity-65">{c.explain[i]}</p>
          </Reveal>
        ))}</div>
      </section>

      <section className={`${wrap} pb-24`}>
        <div className="grid overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand to-[#14329e] text-white lg:grid-cols-2">
          <div className="p-9 md:p-14">
            <Heading light title="When to see a doctor" />
            <ul className="mt-8">{c.signs.map((t) => <li key={t} className="flex gap-4 border-b border-white/20 py-4 text-lg"><Check className="mt-1 shrink-0" size={20} />{t}</li>)}</ul>
            <a href={tel(hospital.phones[0])} className="mt-8 inline-block font-display text-4xl font-light">{hospital.phones[0]}</a>
            <p className="text-sm text-white/65">In an emergency, call or come in directly.</p>
          </div>
          <Photo src={photo(d.slug, 2)} alt="Stock photo" className="min-h-[360px]" />
        </div>
      </section>

      <Steps label="What to expect" title="From first visit to follow-up" items={journey} />

      {team.length > 0 && <section className={`${wrap} pt-24`}><Heading label="Your specialists" title="Meet the consultants" /><div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{team.map((t) => <DoctorCard key={t.name} d={t} />)}</div></section>}

      <section className={`${wrap} grid gap-12 pt-24 lg:grid-cols-[1fr_1.4fr]`}>
        <div><Heading label="Good to know" title="Questions patients ask" /><p className="mt-5 text-sm text-ink/50">General information only. Your doctor’s advice for your case comes first.</p></div>
        <Faq items={c.faqs} />
      </section>

      <div className="pt-24"><PhotoStrip items={[...c.photos.map((k) => pic[k]), img.lobby]} /></div>

      <section className={`${wrap} pt-16`}><Heading title="Other departments" />
        <div className="mt-10 grid gap-4 max-md:grid-cols-2 max-md:gap-3 sm:grid-cols-2 lg:grid-cols-3">{departments.filter((x) => x.slug !== d.slug).map((x) => (
          <Link key={x.slug} to={`/departments/${x.slug}`} className="group relative h-52 overflow-hidden rounded-[2rem] max-md:h-36 max-md:rounded-3xl">
            <Img src={photo(x.slug)} alt="" className="h-full w-full transition duration-1000 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-ink/10" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 font-display text-xl text-white max-md:p-4 max-md:text-sm">{x.name}<ArrowUpRight className="shrink-0 max-md:hidden transition group-hover:rotate-45" /></span>
          </Link>
        ))}</div>
      </section>
      <BookBand />
    </>
  )
}
