import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { HeartHandshake, Languages, Microscope, ShieldCheck, Siren, Users } from 'lucide-react'
import { departments, hospital } from '../data'
import { journey, pic } from '../content'
import { Button, Count, Img, Words, ease, wrap } from '../components/ui'
import { Grad, Heading, PhotoStrip, Split, Steps } from '../components/sections'
import { Model } from '../components/Three'
import { BookBand } from '../components/BookBand'

const values = [[Microscope, 'Clinical depth', 'Orthopaedics, cancer care, gastroenterology, urology, child health, plastic surgery and obstetrics work from one campus.'], [Siren, 'Ready at any hour', 'Emergency care runs day and night, with intensive care, ambulance support and an in-house pharmacy.'], [Languages, 'Your language', 'Doctors speak English, Hindi and Marathi, so families can ask questions comfortably.'], [ShieldCheck, 'Safety first', 'NABH accreditation sets standards for patient safety and quality of care.'], [Users, 'Teamwork', 'When a case needs more than one speciality, consultants can plan it together.'], [HeartHandshake, 'Respect', 'Privacy, consent and honest explanations are part of treatment, not extras.']]

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [0, -90])
  const down = useTransform(scrollYProgress, [0, 1], [0, 90])
  const rise = (d) => ({ initial: { opacity: 0, y: 80 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 1.2, ease } })
  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-white to-mist pb-20 pt-28 md:pt-36">
      <div className="absolute -left-52 top-10 size-[40rem] animate-liquid bg-sky/25 blur-[100px]" />
      <div className={`${wrap} relative text-center`}>
        <h1 className="mx-auto max-w-5xl text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[0.98]"><Words text="A hospital built" delay={0.3} /><br /><Words text="around" delay={0.5} /><Words text="people." delay={0.62} className="bg-gradient-to-r from-brand to-sky bg-clip-text text-transparent" /></h1>
        <motion.p {...rise(0.7)} className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink/65">Sankalp Speciality Hospital is an NABH accredited multi-speciality hospital at Mumbai Naka, Nashik, in its current facility since 2022.</motion.p>
        <motion.div {...rise(0.8)} className="mt-8 flex flex-wrap justify-center gap-3"><Button to="/contact">Book an appointment</Button><Button to="/doctors" variant="line">Meet the doctors</Button></motion.div>
      </div>
      <div className={`${wrap} relative mt-14 grid h-[420px] grid-cols-2 gap-4 md:h-[560px] md:grid-cols-[1fr_1.5fr_1fr]`}>
        <motion.div style={{ y: up }} className="hidden md:block"><motion.div {...rise(0.9)} className="h-[85%] overflow-hidden rounded-t-[14rem] rounded-b-[2rem]"><Img src={pic.nurses} alt="Nursing team (stock photo)" className="h-full w-full" /></motion.div></motion.div>
        <motion.div {...rise(0.75)} className="relative col-span-2 overflow-hidden rounded-[2.5rem] md:col-span-1">
          <Img src={pic.team} alt="Surgical team at work (stock photo)" className="h-full w-full" />
          <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 rounded-3xl bg-white/90 p-5 text-center backdrop-blur-xl">
            {[[255321, '+', 'Outpatients'], [16672, '+', 'Surgeries'], [22, '', 'Years']].map(([n, s, l]) => <div key={l}><p className="font-display text-xl font-semibold text-brand md:text-3xl"><Count to={n} suffix={s} /></p><p className="text-xs text-ink/55">{l}</p></div>)}
          </div>
        </motion.div>
        <motion.div style={{ y: down }} className="hidden self-end md:block md:h-full"><motion.div {...rise(1)} className="ml-auto h-[85%] translate-y-[17%] overflow-hidden rounded-t-[2rem] rounded-b-[14rem]"><Img src={pic.smile} alt="Doctor with a patient (stock photo)" className="h-full w-full" /></motion.div></motion.div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Hero />
      <section className={`${wrap} py-24 md:py-32`}>
        <Split src={pic.elder} alt="Doctor speaking with an older patient (stock photo)" badge={<><p className="font-display text-4xl font-semibold text-brand">24×7</p><p className="text-sm text-ink/60">Emergency care</p></>}>
          <Heading label="Who we are" title={<>Specialist care, <Grad>close to home</Grad></>} />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/65">
            <p>Families in and around Nashik should not have to travel to another city for specialist treatment. Sankalp brings surgery, intensive care, diagnostics and {departments.length} core departments together on one campus.</p>
            <p>That means a patient with several concerns can be seen by the right people without carrying files from one place to another.</p>
            <p className="text-sm text-ink/45">Operated by {hospital.legal}.</p>
          </div>
          <Button to="/departments" variant="line" className="mt-8">Explore departments</Button>
        </Split>
      </section>

      <section className={`${wrap} pb-24`}><div className="rail grid gap-5 lg:grid-cols-2">
        {[['Our mission', 'To offer timely, ethical and dependable specialist care, explained in words patients understand.', 'bg-gradient-to-br from-brand to-[#14329e]'], ['Our promise', 'To listen first, treat with dignity, and be open about choices, risks and costs.', 'bg-ink']].map(([t, p, bg]) => (
          <div key={t} className={`relative overflow-hidden rounded-[2.5rem] p-10 text-white md:p-14 ${bg}`}><div className="absolute -right-20 -top-20 size-72 animate-liquid bg-white/10" /><h2 className="relative text-3xl text-white/70">{t}</h2><p className="relative mt-8 font-display text-3xl font-medium leading-snug md:text-4xl">{p}</p></div>
        ))}
      </div></section>

      <section className={`${wrap} pb-24`}>
        <Heading center label="What guides us" title="Values you can feel at the bedside" />
        <div className="rail mt-14 max-md:mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{values.map(([Icon, t, p]) => (
          <div key={t} className="group rounded-[2rem] bg-white p-8 transition duration-700 hover:-translate-y-2 hover:shadow-[0_40px_70px_-40px_rgb(43_99_246/.6)]">
            <span className="grid size-16 place-items-center rounded-2xl bg-frost text-brand transition duration-500 group-hover:bg-brand group-hover:text-white"><Icon /></span>
            <h3 className="mt-8 text-2xl">{t}</h3><p className="mt-3 leading-relaxed text-ink/60">{p}</p>
          </div>
        ))}</div>
      </section>

      <Steps label="Your journey" title="How care works here" items={journey} />

      <section className={`${wrap} py-24 md:py-32`}>
        <Split flip src={pic.theatre} alt="Operating theatre (stock photo)">
          <Heading label="Infrastructure" title="Built for serious treatment" text="The campus supports planned surgery and emergencies alike." />
          <div className="mt-10 grid grid-cols-2 gap-4">{[[60, 'Beds, up to'], [4, 'Operating theatres'], [12, 'Intensive care beds'], [departments.length, 'Core departments']].map(([n, l]) => <div key={l} className="rounded-3xl bg-white p-6"><p className="font-display text-5xl font-light text-brand"><Count to={n} /></p><p className="mt-2 text-sm text-ink/60">{l}</p></div>)}</div>
          <Button to="/facilities" variant="line" className="mt-8">See facilities</Button>
        </Split>
      </section>

      <PhotoStrip items={[pic.lobby, pic.room, pic.lab, pic.consult, pic.corridor]} />

      <section className={`${wrap} pt-20`}>
        <div className="grid items-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-frost to-white md:grid-cols-2">
          <div className="p-9 md:p-14"><Heading title="Listening comes first" text="A careful history and examination guide which tests are useful. Ask us anything; no question is too small." /><Button to="/patients" className="mt-8">Plan your visit</Button></div>
          <Model name="stethoscope" className="h-[420px]" />
        </div>
      </section>
      <BookBand />
    </>
  )
}
