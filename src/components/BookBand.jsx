import { Link } from 'react-router-dom'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { ArrowUpRight, CalendarCheck, Phone, Siren, Stethoscope } from 'lucide-react'
import { hospital, tel } from '../data'
import { pic } from '../content'
import { Button, Img, Reveal, wrap } from './ui'

/* booking call-to-action shown at the foot of most pages */
export function BookBand() {
  const x = useMotionValue(300), y = useMotionValue(100)
  const glow = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgb(74 125 255 / .35), transparent 70%)`
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top) }
  const ways = [
    [CalendarCheck, 'Book a visit', 'Send an appointment request', { to: '/contact' }],
    [Stethoscope, 'Find a doctor', 'Browse our consultants', { to: '/doctors' }],
    [Siren, 'Emergency, 24×7', hospital.phones[0], { href: tel(hospital.phones[0]) }],
  ]
  return (
    <section className={`${wrap} py-20 md:py-28`}>
      <Reveal>
        <div onPointerMove={move} className="relative overflow-hidden rounded-[3rem] bg-[#060b26] text-white shadow-[0_60px_100px_-50px_rgb(20_50_158/.8)]">
          <motion.div aria-hidden="true" className="absolute inset-0" style={{ background: glow }} />
          <div className="absolute -left-32 -top-32 size-[30rem] animate-liquid bg-brand/30 blur-[90px]" />
          <div className="relative grid lg:grid-cols-[1.25fr_1fr]">
            <div className="p-7 pb-10 md:p-14">
              <p className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold"><span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-400" /><span className="relative size-2 rounded-full bg-emerald-400" /></span>Emergency care open now, day and night</p>
              <h2 className="mt-8 text-4xl leading-[1.02] md:text-7xl">Speak to the <span className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent">right specialist.</span></h2>
              <p className="mt-6 max-w-md text-lg text-white/65">Tell us what is troubling you. Request a visit online or call, and take the first step towards feeling better.</p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Button to="/contact" variant="white">Book an appointment</Button>
                <a href={tel(hospital.mobile)} className="group flex items-center gap-3"><span className="grid size-12 place-items-center rounded-full border border-white/25 transition duration-500 group-hover:bg-white group-hover:text-ink"><Phone size={18} /></span><span className="leading-tight"><span className="block text-xs text-white/50">Or call us</span><span className="font-display text-lg font-semibold">{hospital.mobile}</span></span></a>
              </div>
            </div>
            <div className="relative min-h-[340px] max-md:min-h-[250px] px-7 lg:px-0 lg:pr-10 lg:pt-10">
              <div className="h-full min-h-[340px] max-md:min-h-[250px] overflow-hidden rounded-t-[14rem] border border-b-0 border-white/15"><Img src={pic.smile} alt="Doctor with a patient (stock photo)" className="h-full w-full" /></div>
              <div aria-hidden="true" className="absolute left-3 top-6 grid size-32 max-md:size-24 place-items-center rounded-full bg-white text-ink shadow-2xl lg:-left-14 lg:top-14 lg:size-36">
                <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_18s_linear_infinite]"><path id="seal" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" fill="none" /><text fontSize="9" fontWeight="700" fill="currentColor"><textPath href="#seal" textLength="228">Sankalp Speciality Hospital • Nashik •</textPath></text></svg>
                <span className="font-display text-2xl font-bold text-brand">24×7</span>
              </div>
            </div>
          </div>
          <div className="relative grid gap-px border-t border-white/10 bg-white/10 md:grid-cols-3">
            {ways.map(([Icon, t, p, link]) => {
              const Tag = link.to ? Link : 'a'
              return (
                <Tag key={t} {...link} className="group flex items-center gap-4 bg-[#060b26] p-7 max-md:p-5 transition-colors duration-500 hover:bg-brand">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-sky transition group-hover:bg-white group-hover:text-brand"><Icon size={22} /></span>
                  <span className="min-w-0 flex-1"><span className="block font-display text-xl font-semibold">{t}</span><span className="block text-sm text-white/55 group-hover:text-white/80">{p}</span></span>
                  <ArrowUpRight className="shrink-0 transition duration-500 group-hover:rotate-45" />
                </Tag>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
