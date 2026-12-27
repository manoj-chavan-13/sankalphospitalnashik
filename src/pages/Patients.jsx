import { useState } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, CalendarCheck, Check, ClipboardCheck, HeartPulse, HelpCircle, Home, ShieldCheck } from 'lucide-react'
import { hospital, insurers, tel } from '../data'
import { pic } from '../content'
import { Button, Img, Words, ease, wrap } from '../components/ui'
import { Faq, Grad, Heading, Split, Steps, goTo } from '../components/sections'
import { BookBand } from '../components/BookBand'

const quick = [[CalendarCheck, 'Before you come', 'checklist'], [HeartPulse, 'Your stay', 'stay'], [ShieldCheck, 'Insurance', 'insurance'], [HelpCircle, 'Questions', 'faq']]

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-mist pb-16 pt-24 md:pt-28">
      <div className="absolute -right-40 top-10 size-[36rem] animate-liquid bg-sky/25 blur-[100px]" />
      <div className={`${wrap} relative`}>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink text-white">
          <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}><Img src={pic.smile} alt="" className="h-full w-full" /></motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent" />
          <div className="relative flex min-h-[520px] flex-col justify-end p-7 pb-28 md:p-14 md:pb-32">
            <h1 className="max-w-3xl text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[1]"><Words text="Your visit," delay={0.3} /><br /><Words text="made simple." delay={0.55} className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent" /></h1>
            <p className="mt-6 max-w-md text-lg text-white/75">What to bring, how admission works, using insurance and going home.</p>
            <div className="mt-8"><Button to="/contact" variant="white">Book an appointment</Button></div>
          </div>
        </div>
        <div className="relative -mt-16 grid gap-3 px-4 max-md:grid-cols-2 max-md:px-2 sm:grid-cols-2 md:px-10 lg:grid-cols-4">{quick.map(([Icon, t, id], i) => (
          <motion.button key={id} onClick={() => goTo(id)} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.1, duration: 1, ease }} className="group flex items-center gap-4 rounded-3xl bg-white p-6 text-left max-md:flex-col max-md:items-start max-md:p-4 shadow-[0_30px_60px_-35px_rgb(11_20_64/.5)]">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-frost text-brand transition duration-500 group-hover:bg-brand group-hover:text-white"><Icon /></span><span className="font-display text-xl font-semibold max-md:text-base">{t}</span>
          </motion.button>
        ))}</div>
      </div>
    </section>
  )
}

const lists = {
  'First consultation': ['Previous reports and prescriptions', 'List of current medicines and doses', 'Allergies, if any', 'Photo ID', 'Your questions, written down'],
  'Planned admission': ['Doctor’s admission advice', 'Recent test reports and scans', 'Insurance card, policy and photo ID', 'Regular medicines in original packs', 'Comfortable clothes and toiletries', 'One attendant’s name and number'],
  'With a child': ['Vaccination card', 'Birth and discharge records for infants', 'List of medicines given, with times', 'Feeding items and a spare set of clothes', 'A favourite toy or blanket'],
  'For maternity': ['Antenatal file and all scan reports', 'Blood group report', 'Insurance papers and photo ID', 'Clothes for mother and baby', 'Phone charger and emergency contacts'],
}

function Checklist() {
  const [tab, setTab] = useState('First consultation')
  const [done, setDone] = useState({})
  const count = lists[tab].filter((t) => done[tab + t]).length
  return (
    <section id="checklist" className={`${wrap} scroll-mt-24 py-24`}>
      <Heading center label="Before you come" title="Pack without the stress" text="Tick items as you gather them." />
      <div className="chips mt-10 flex flex-wrap justify-center gap-2">{Object.keys(lists).map((k) => <button key={k} aria-pressed={k === tab} onClick={() => setTab(k)} className={`rounded-full px-6 py-3 text-sm font-semibold transition duration-500 ${k === tab ? 'bg-brand text-white' : 'bg-white hover:bg-frost'}`}>{k}</button>)}</div>
      <div className="mx-auto mt-8 max-w-3xl rounded-[2.5rem] bg-white p-5 md:p-9">
        <div className="h-2 overflow-hidden rounded-full bg-frost"><div className="h-full rounded-full bg-gradient-to-r from-brand to-sky transition-all duration-700" style={{ width: (count / lists[tab].length) * 100 + '%' }} /></div>
        <p className="mt-3 text-sm text-ink/55" role="status">{count} of {lists[tab].length} ready</p>
        <ul className="mt-4">{lists[tab].map((t) => { const on = !!done[tab + t]; return (
          <li key={t}><label className="flex cursor-pointer items-center gap-4 border-b border-ink/10 py-4 text-lg">
            <input type="checkbox" className="peer sr-only" checked={on} onChange={() => setDone({ ...done, [tab + t]: !on })} />
            <span className={`grid size-8 shrink-0 place-items-center rounded-full ring-1 transition peer-focus-visible:outline-3 peer-focus-visible:outline-brand ${on ? 'bg-brand text-white ring-brand' : 'ring-ink/25'}`}>{on && <Check size={16} />}</span>
            <span className={on ? 'text-ink/40 line-through' : ''}>{t}</span>
          </label></li>) })}</ul>
      </div>
    </section>
  )
}

const stay = [['Admission', 'Share ID, insurance and reports. Staff explain the estimate and consent forms.'], ['During your stay', 'Doctors review you on rounds. Tell the nurse about pain, allergies or concerns.'], ['Discharge', 'Collect your summary, prescriptions and reports, and settle or confirm the bill.'], ['Recovery at home', 'Follow medicine and wound instructions and keep your review date.']]
const rights = [['You can expect', ['A clear explanation of your condition', 'To give or refuse informed consent', 'Privacy and respectful treatment', 'An estimate of costs', 'Copies of your records on request']], ['You can help by', ['Sharing your full medical history', 'Following visiting hours and hygiene rules', 'Keeping the ward quiet', 'Not smoking on the premises', 'Telling staff when something feels wrong']]]
const praise = [['Cleanliness', 'Reviewers mention clean premises and frequent housekeeping.'], ['Modern setup', 'Modern rooms and equipment come up often.'], ['Staff', 'Doctors and nurses are described as polite and cooperative.'], ['Food', 'Reviewers note good food options.']]
const faq = [['Is emergency care available at night?', 'Yes. Emergency care is open 24 hours a day. Call the hospital or come in directly.'], ['When can I see a specialist?', 'Timings differ from doctor to doctor, so call before you travel.'], ['Can I use cashless insurance?', 'Cashless treatment is listed with several insurers. Check your policy and TPA at the billing desk before admission.'], ['What if my insurer does not approve cashless?', 'You may be able to pay and claim reimbursement afterwards. Keep every bill, report and the discharge summary.'], ['Can a family member stay?', 'Attendant accommodation is available. Ask which rooms allow it.'], ['Which languages do the doctors speak?', 'English, Hindi and Marathi.']]

export default function Patients() {
  return (
    <>
      <Hero />
      <Checklist />
      <div id="stay" className="scroll-mt-20"><Steps label="Your stay" title="From admission to home" items={stay} /></div>

      <section id="insurance" className={`${wrap} scroll-mt-24 py-24 md:py-32`}>
        <Split src={pic.chart} alt="Doctor completing paperwork (stock photo)">
          <Heading label="Cashless insurance" title={<>Paperwork, <Grad>step by step</Grad></>} />
          <ol className="mt-8">{[['Show your policy', 'Give your card and ID at the billing desk.'], ['Pre-authorisation', 'For planned admissions, start a few days early. In emergencies, inform the insurer as soon as possible.'], ['Insurer’s decision', 'Approval may be full or partial. Ask what you will need to pay.'], ['At discharge', 'Final bills go to the insurer before you leave.']].map(([t, p], i) => <li key={t} className="flex gap-5 border-b border-ink/10 py-5"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-semibold text-white">{i + 1}</span><div><h3 className="text-xl">{t}</h3><p className="mt-1 text-ink/60">{p}</p></div></li>)}</ol>
        </Split>
        <ul className="rail mt-20 max-md:mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{insurers.map((n) => <li key={n} className="rounded-3xl bg-white p-6 transition duration-700 hover:-translate-y-2"><BadgeCheck className="text-brand" /><p className="mt-6 font-display text-xl font-semibold">{n}</p></li>)}</ul>
        <p className="mt-6 text-ink/60">Confirm current tie-ups before admission. For other providers, call <a className="font-semibold text-brand" href={tel(hospital.phones[0])}>{hospital.phones[0]}</a>.</p>
      </section>

      <section className={`${wrap} grid gap-5 pb-24 lg:grid-cols-2`}>{rights.map(([t, items], i) => (
        <div key={t} className={`rounded-[2.5rem] p-9 md:p-12 ${i ? 'bg-white' : 'bg-gradient-to-br from-brand to-[#14329e] text-white'}`}>
          {i ? <Home className="text-brand" size={36} /> : <ClipboardCheck size={36} />}<h2 className="mt-6 text-3xl md:text-4xl">{t}</h2>
          <ul className="mt-7">{items.map((x) => <li key={x} className="flex gap-4 border-b border-current/15 py-4 text-lg"><Check className="mt-1 shrink-0" size={18} />{x}</li>)}</ul>
        </div>
      ))}</section>

      <section className="rounded-[2.5rem] bg-ink py-24 text-white"><div className={wrap}>
        <Heading light label="Feedback" title="What reviewers appreciate" text="Themes summarised from public listings. Justdial shows 4.8/5 from about 1,582 ratings." />
        <div className="rail mt-12 max-md:mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{praise.map(([t, p]) => <div key={t} className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-7"><h3 className="text-2xl">{t}</h3><p className="mt-3 text-white/60">{p}</p></div>)}</div>
      </div></section>

      <section id="faq" className={`${wrap} grid scroll-mt-24 gap-12 pt-24 lg:grid-cols-[1fr_1.4fr]`}>
        <div><Heading label="Help" title="Common questions" /><div className="mt-8 h-64 overflow-hidden rounded-[2rem]"><Img src={pic.nurseElder} alt="Nurse with a patient (stock photo)" className="h-full w-full" /></div></div>
        <Faq items={faq} />
      </section>
      <BookBand />
    </>
  )
}
