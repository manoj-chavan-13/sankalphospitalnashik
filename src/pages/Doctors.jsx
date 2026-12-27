import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ClipboardList, FileText, MessageCircleQuestion, Pill, Search } from 'lucide-react'
import { departments, doctors } from '../data'
import { pic } from '../content'
import { Button, Words, ease, wrap } from '../components/ui'
import { Faq, Heading, Split, goTo } from '../components/sections'
import DoctorCard from '../components/DoctorCard'
import { BookBand } from '../components/BookBand'

const tints = ['from-[#4a7dff] to-[#14329e] text-white', 'from-ink to-[#1d3c9e] text-white', 'from-white to-frost text-ink']

/* two columns of name cards gliding in opposite directions (no stock faces for real doctors) */
function Column({ list, reverse }) {
  return (
    <div className="flex flex-col animate-marquee-y" style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
      {[...list, ...list].map((d, i) => (
        <div key={i} className="pb-4"><div className={`rounded-[2rem] bg-gradient-to-br p-6 shadow-[0_25px_50px_-30px_rgb(11_20_64/.6)] ${tints[i % 3]}`}>
          <span className="grid size-14 place-items-center rounded-full border border-current/30 font-display text-xl">{d.name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')}</span>
          <p className="mt-8 font-display text-xl font-semibold leading-tight">{d.name}</p><p className="mt-1 text-xs opacity-70">{d.role}</p>
        </div></div>
      ))}
    </div>
  )
}

const bring = [[FileText, 'Old reports', 'Scans, blood tests and discharge summaries, newest first.'], [Pill, 'Your medicines', 'Carry the strips or a written list with doses.'], [ClipboardList, 'A symptom note', 'When it began, what makes it better or worse.'], [MessageCircleQuestion, 'Your questions', 'Write them down so nothing is missed.']]

export default function Doctors() {
  const [group, setGroup] = useState('All')
  const [q, setQ] = useState('')
  const list = doctors.filter((d) => (group === 'All' || d.group === group) && (d.name + d.role).toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-mist pt-24 md:pt-28">
        <div className="absolute -left-52 top-10 size-[40rem] animate-liquid bg-sky/25 blur-[100px]" />
        <div className={`${wrap} relative grid gap-10 lg:min-h-[720px] lg:grid-cols-[1.2fr_1fr]`}>
          <div className="self-center py-10">
            <h1 className="text-[clamp(2.8rem,6vw,5.6rem)] font-semibold leading-[0.98]"><Words text="Meet the" delay={0.3} /><br /><Words text="specialists." delay={0.5} className="bg-gradient-to-r from-brand to-sky bg-clip-text text-transparent" /></h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">Consultants in surgery, cancer care, child health and women’s health. Choose one and request a visit.</p>
            <div className="mt-8 flex flex-wrap gap-3"><button onClick={() => goTo('team')} className="liquid rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white">Find your doctor</button><Button to="/contact" variant="line">Request a visit</Button></div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4">{[[doctors.length, 'Consultants'], [departments.length, 'Departments'], ['3', 'Languages']].map(([n, l]) => <div key={l} className="border-t border-ink/20 pt-4"><dt className="text-sm text-ink/55">{l}</dt><dd className="font-display text-4xl font-light">{n}</dd></div>)}</dl>
          </div>
          <div aria-hidden="true" className="grid h-[480px] max-md:h-[300px] grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(transparent,#000_15%,#000_85%,transparent)] lg:h-[720px]">
            <Column list={doctors.slice(0, 5)} /><Column list={doctors.slice(5)} reverse />
          </div>
        </div>
      </section>

      <section id="team" className={`${wrap} scroll-mt-24 pt-20`}>
        <Heading label="Our team" title="Find the right doctor" />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-[2rem] bg-white p-4">
          <div className="flex flex-wrap gap-2 max-md:grid max-md:w-full max-md:grid-cols-2">{['All', 'Surgery', 'Medicine', 'Child & Mother'].map((g) => <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)} className={`rounded-full px-5 py-3 text-sm font-semibold transition duration-500 ${g === group ? 'bg-brand text-white' : 'hover:bg-frost'}`}>{g}</button>)}</div>
          <label className="flex w-full items-center gap-3 rounded-full bg-mist px-5 py-3 focus-within:ring-2 focus-within:ring-brand sm:w-72"><Search size={18} className="text-brand" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or speciality" aria-label="Search doctors" className="w-full bg-transparent text-sm outline-none" /></label>
        </div>
        <motion.div layout className="mt-12 grid gap-x-8 gap-y-16 max-md:mt-6 max-md:gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{list.map((d) => <motion.div layout key={d.name} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.6, ease }}><DoctorCard d={d} /></motion.div>)}</AnimatePresence>
        </motion.div>
        {!list.length && <p className="py-16 text-center text-lg text-ink/55">No doctor matches that search. Try another name or speciality.</p>}
      </section>

      <section className={`${wrap} pt-28`}>
        <Heading center label="Before you come" title="Make your consultation count" />
        <div className="mt-12 grid gap-5 max-md:mt-8 max-md:grid-cols-2 max-md:gap-3 sm:grid-cols-2 lg:grid-cols-4">{bring.map(([Icon, t, p]) => <div key={t} className="rounded-[2rem] bg-white p-8 max-md:rounded-3xl max-md:p-5 transition duration-700 hover:-translate-y-2"><span className="grid size-14 place-items-center rounded-2xl bg-brand text-white"><Icon /></span><h3 className="mt-8 text-2xl max-md:mt-5 max-md:text-lg">{t}</h3><p className="mt-3 text-ink/60 max-md:text-sm">{p}</p></div>)}</div>
      </section>

      <section className={`${wrap} pt-28`}>
        <Split src={pic.consult} alt="Consultation in progress (stock photo)">
          <Heading label="Your consultation" title="A conversation, not a rush" text="Tell your doctor what worries you most. Ask what the options are, and what happens if you wait." />
          <div className="mt-8"><Faq items={[['How do I choose a doctor?', 'Pick by speciality. If unsure, use the department finder or ask the front desk.'], ['Are the fees fixed?', 'Fees shown are indicative and can change. Confirm when you book.'], ['Can I get the same doctor for follow-up?', 'Ask for your consultant by name when booking a review visit.']]} /></div>
        </Split>
      </section>
      <BookBand />
    </>
  )
}
