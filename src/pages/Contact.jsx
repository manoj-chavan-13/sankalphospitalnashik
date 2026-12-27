import { useState } from 'react'
import { motion } from 'framer-motion'
import { Ambulance, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { doctors, hospital, tel } from '../data'
import { pic } from '../content'
import { Img, Words, ease, wrap } from '../components/ui'
import { Faq, Heading, goTo } from '../components/sections'

export default function Contact() {
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nDoctor: ${f.doctor || 'Any'}\nPreferred date: ${f.date}`
    location.href = `mailto:${hospital.email}?subject=${encodeURIComponent('Appointment request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const field = 'mt-2 w-full rounded-2xl bg-mist px-5 py-4 text-base text-ink outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-brand'
  const q = encodeURIComponent('Sankalp Speciality Hospital Mumbai Naka Nashik')
  const map = 'https://www.google.com/maps/search/?api=1&query=' + q
  const rise = (d) => ({ initial: { opacity: 0, y: 60 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 1, ease } })
  const card = 'group block rounded-[2rem] border border-white/15 bg-white/10 p-7 max-md:h-full max-md:rounded-3xl max-md:p-4 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:bg-white hover:text-ink'
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-28 text-white md:pt-36">
        <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}><Img src={pic.corridor} alt="" className="h-full w-full" /></motion.div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#050a24]/95 via-[#0b1440]/85 to-[#2b63f6]/55" />
        <div className="absolute -right-40 -top-40 size-[640px] animate-liquid bg-brand/35 blur-[120px]" />
        <div className={`${wrap} relative`}>
          <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <h1 className="text-[clamp(2.8rem,6.4vw,5.8rem)] font-semibold leading-[1]"><Words text="We are here," delay={0.3} /><br /><Words text="day and night." delay={0.55} className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent" /></h1>
            <motion.div {...rise(0.7)}><p className="text-lg text-white/70">Request a visit or call to confirm a time. In an emergency, call or come in directly.</p><button onClick={() => goTo('book')} className="liquid mt-7 rounded-full bg-white px-7 py-4 text-sm font-semibold text-ink">Request an appointment</button></motion.div>
          </div>
          <div className="mt-16 grid gap-4 max-md:mt-10 max-md:grid-cols-2 max-md:gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[[Ambulance, 'Emergency', hospital.phones[0], tel(hospital.phones[0])], [Phone, 'Appointments', hospital.mobile, tel(hospital.mobile)], [Mail, 'Email', hospital.email, 'mailto:' + hospital.email], [MapPin, 'Find us', 'Mumbai Naka, Nashik', map]].map(([Icon, l, v, href], i) => (
              <motion.div key={l} {...rise(0.8 + i * 0.1)} className="min-w-0"><a href={href} className={card}><Icon className="text-sky group-hover:text-brand" size={30} /><span className="mt-8 block text-sm opacity-60">{l}</span><span className="mt-1 block break-words font-display text-xl font-semibold max-md:break-all max-md:text-[11px]">{v}</span></a></motion.div>
            ))}
          </div>
        </div>
      </section>
      <section id="book" className={`${wrap} grid scroll-mt-24 gap-8 py-24 lg:grid-cols-[1.3fr_1fr]`}>
        <div className="rounded-[2.5rem] bg-white p-7 shadow-[0_40px_80px_-50px_rgb(11_20_64/.5)] md:p-12">
          <Heading label="Appointment" title="Request your visit" text="This prepares an email to the hospital. Your visit is confirmed only when the hospital replies or calls." />
          <form onSubmit={submit} className="mt-10 grid gap-5 sm:grid-cols-2">
          <label className="text-sm text-ink/60">Patient name<input className={field} name="name" required /></label>
          <label className="text-sm text-ink/60">Mobile number<input className={field} name="phone" type="tel" required pattern="[0-9+ ]{10,15}" /></label>
          <label className="text-sm text-ink/60">Doctor<select key={params.get('doctor')} className={field} name="doctor" defaultValue={params.get('doctor') || ''}><option value="">Any available doctor</option>{doctors.map((d) => <option key={d.name}>{d.name}</option>)}</select></label>
          <label className="text-sm text-ink/60">Preferred date<input className={field} name="date" type="date" required /></label>
          <button className="liquid rounded-full bg-brand py-4 font-semibold text-white sm:col-span-2">Prepare email request</button>
          {sent && <p role="status" className="text-sm text-ink/60 sm:col-span-2">Your email app should open. The request is sent only when you press Send there.</p>}
          </form>
        </div>
        <div className="space-y-5">
          <div className="h-64 overflow-hidden rounded-[2.5rem]"><Img src={pic.desk} alt="Doctor at a desk (stock photo)" className="h-full w-full" /></div>
          <div className="rounded-[2.5rem] bg-gradient-to-br from-brand to-[#14329e] p-8 text-white"><h2 className="text-2xl">Call us</h2>{[...hospital.phones, hospital.mobile].map((p) => <a key={p} href={tel(p)} className="mt-3 block font-display text-3xl font-light">{p}</a>)}</div>
          <div className="rounded-[2.5rem] bg-ink p-8 text-white"><h2 className="text-2xl">Visit</h2><p className="mt-3 text-white/70">{hospital.address}</p></div>
        </div>
      </section>
      <section className={`${wrap} grid overflow-hidden lg:grid-cols-[1fr_1.6fr] lg:gap-8`}>
        <div className="self-center py-6"><Heading label="Getting here" title="At Mumbai Naka" text="The State Transport Bus Stand is about 1.1 to 1.4 km away and Nashik Road station about 8 km." />
          <a href={map} className="liquid mt-8 inline-flex items-center gap-3 rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white">Get directions <Navigation size={16} /></a></div>
        <iframe title="Map showing Sankalp Speciality Hospital" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" className="h-[460px] w-full rounded-[2.5rem] border-0" />
      </section>
      <section className={`${wrap} grid gap-12 py-24 lg:grid-cols-[1fr_1.4fr]`}>
        <Heading label="Before you call" title="Quick answers" />
        <Faq items={[['What should I say when I call?', 'The patient’s name and age, the main problem, how long it has lasted and any doctor you prefer.'], ['How soon will I hear back after emailing?', 'Reply times vary. If it is urgent, call instead.'], ['What if it is an emergency?', 'Do not wait for an email. Call ' + hospital.phones[0] + ' or come to the hospital.']]} />
      </section>
    </>
  )
}
