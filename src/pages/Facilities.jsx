import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Accessibility, BedDouble, Car, Check, Coffee, Pill, Users, Wifi } from 'lucide-react'
import { pic } from '../content'
import { Count, Img, Words, ease, wrap } from '../components/ui'
import { Bento, Grad, Heading, PhotoStrip, Split } from '../components/sections'
import { Model } from '../components/Three'
import { BookBand } from '../components/BookBand'

/* framed photo grows to fill the screen as you scroll */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const clip = useTransform(scrollYProgress, [0, 0.7], ['inset(48% 6% 4% 6% round 40px)', 'inset(0% 0% 0% 0% round 0px)'])
  const fade = useTransform(scrollYProgress, [0.15, 0.45], [1, 0])
  const late = useTransform(scrollYProgress, [0.55, 0.8], [0, 1])
  return (
    <section ref={ref} className="h-[220svh] max-md:h-[170svh] bg-[#060b26] text-white">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0"><Img src={pic.lobby} alt="Hospital reception (stock photo)" className="h-full w-full" /><div className="absolute inset-0 bg-ink/35" /></motion.div>
        <motion.div style={{ opacity: fade }} className={`${wrap} relative pt-28 text-center md:pt-32`}>
          <h1 className="text-[clamp(2.6rem,6.4vw,5.8rem)] font-semibold leading-[1]"><Words text="Spaces designed" delay={0.3} /><br /><Words text="for recovery." delay={0.55} className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent" /></h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-white/65">Theatres, intensive care, rooms and diagnostics. Scroll to step inside.</p>
        </motion.div>
        <motion.div style={{ opacity: late }} className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent pb-10 pt-32">
          <div className={`${wrap} grid grid-cols-2 gap-6 md:grid-cols-4`}>{[[60, 'Beds, up to'], [4, 'Operating theatres'], [12, 'Intensive care beds'], [24, 'Hours of emergency care']].map(([n, l]) => <div key={l} className="border-t border-white/40 pt-4"><p className="font-display text-4xl md:text-6xl"><Count to={n} /></p><p className="text-sm text-white/70">{l}</p></div>)}</div>
        </motion.div>
      </div>
    </section>
  )
}

const zones = [
  ['Operating theatres', 'theatre2', 'Four theatres support orthopaedic, gastrointestinal, paediatric, plastic and cancer surgery.', ['Planned and emergency surgery', 'Keyhole (laparoscopic) procedures', 'Joint replacement and trauma']],
  ['Intensive care', 'drip', 'A 12-bed ICU for patients who need close, continuous observation.', ['Continuous monitoring', 'Care after major surgery', 'Support for serious illness']],
  ['Patient rooms', 'room', 'Inpatient rooms where patients can rest, with space for an attendant.', ['Attendant accommodation', 'Nursing support', 'Ask about room categories']],
  ['Diagnostics', 'pipette', 'Tests on site so that decisions are not delayed.', ['X-ray and ultrasound', 'Pathology', 'Biopsy']],
  ['Emergency', 'corridor', 'Open day and night, with ambulance support.', ['24×7 reception', 'Ambulance support', 'Access to ICU and theatres']],
]

function Zones() {
  const [on, setOn] = useState(0)
  const [name, key, text, points] = zones[on]
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <Heading label="Explore the campus" title={<>Where your care <Grad>happens</Grad></>} />
      <div className="chips mt-10 flex flex-wrap gap-2">{zones.map(([t], i) => <button key={t} aria-pressed={on === i} onClick={() => setOn(i)} className={`rounded-full px-6 py-3 text-sm font-semibold transition duration-500 ${on === i ? 'bg-ink text-white' : 'bg-white hover:bg-frost'}`}>{t}</button>)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease }} className="mt-8 grid overflow-hidden rounded-[2.5rem] bg-white lg:grid-cols-[1.5fr_1fr]">
          <Img src={pic[key]} alt={name + ' (stock photo)'} className="h-72 w-full lg:h-[540px]" />
          <div className="flex flex-col justify-center p-8 md:p-12"><h3 className="text-3xl md:text-5xl">{name}</h3><p className="mt-5 text-lg leading-relaxed text-ink/65">{text}</p>
            <ul className="mt-8">{points.map((p) => <li key={p} className="flex items-center gap-3 border-t border-ink/10 py-4"><Check size={18} className="text-brand" />{p}</li>)}</ul></div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

const amenities = [[Pill, '24×7 pharmacy', 'Medicines available in-house.'], [Coffee, 'Cafeteria', 'Refreshments for patients’ families.'], [Car, 'Parking', 'Including accessible parking.'], [Wifi, 'Wi-Fi', 'Stay in touch during your visit.'], [Accessibility, 'Wheelchair access', 'Accessible entrance and seating.'], [BedDouble, 'Attendant stay', 'A family member can stay close.'], [Users, 'Front desk help', 'Guidance on admission and billing.']]

export default function Facilities() {
  return (
    <>
      <Hero />
      <Zones />
      <section className={`${wrap} space-y-28 pb-28`}>
        <Split src={pic.brightOT} alt="Surgery under theatre lights (stock photo)" badge={<p className="font-display text-lg font-semibold">4 theatres</p>}>
          <Heading label="Surgery" title="Prepared before you arrive" text="Before a planned operation you meet your surgeon and anaesthetist, review reports and get clear instructions on fasting and medicines." />
        </Split>
        <Split flip src={pic.nurseElder} alt="Nurse with an older patient (stock photo)" badge={<p className="font-display text-lg font-semibold">Care round the clock</p>}>
          <Heading label="Nursing" title="Someone is close by" text="Nurses check vital signs, give medicines on time, help with movement and call the doctor when something changes." />
        </Split>
        <Split src={pic.scope} alt="Laboratory microscope (stock photo)">
          <Heading label="Diagnostics" title="Answers without extra trips" text="Imaging and pathology on site help your doctor move from question to plan. Ask when reports will be ready." />
        </Split>
      </section>

      <section className={`${wrap} pb-24`}>
        <Heading center label="Gallery" title="A look around" text="Representative stock photos, to be replaced with pictures of the hospital." />
        <Bento items={[[pic.modernOT, 'Theatre'], [pic.room2, 'Recovery room'], [pic.lab, 'Laboratory'], [pic.roomDesk, 'Private room'], [pic.ward, 'Ward']]} />
      </section>

      <section className="rounded-[2.5rem] bg-[#060b26] py-24 text-white"><div className={wrap}>
        <Heading light label="For patients and families" title="Comforts that matter" />
        <div className="mt-12 grid gap-4 max-md:mt-8 max-md:grid-cols-2 max-md:gap-3 sm:grid-cols-2 lg:grid-cols-4">{amenities.map(([Icon, t, p]) => <div key={t} className="group rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.08] to-transparent p-7 max-md:rounded-3xl max-md:p-5 transition duration-700 hover:-translate-y-2 hover:border-sky/60"><Icon className="text-sky transition duration-500 group-hover:scale-125" size={32} /><h3 className="mt-8 text-2xl max-md:mt-4 max-md:text-base">{t}</h3><p className="mt-2 text-white/60 max-md:text-xs">{p}</p></div>)}
          <Model name="capsule" className="h-56 rounded-[2rem] max-md:h-auto max-md:min-h-36 max-md:rounded-3xl bg-gradient-to-br from-brand to-[#14329e] lg:h-auto" /></div>
      </div></section>
      <div className="pt-20"><PhotoStrip items={[pic.corridor, pic.room3, pic.surgery, pic.tubes, pic.nurses]} /></div>
      <BookBand />
    </>
  )
}
