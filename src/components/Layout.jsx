import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CalendarCheck, Stethoscope, ChevronDown, Menu, Phone, X } from 'lucide-react'
import { departments, hospital, tel } from '../data'
import { ease, wrap } from './ui'

const links = [['Home', '/'], ['About', '/about'], ['Departments', '/departments'], ['Doctors', '/doctors'], ['Facilities', '/facilities'], ['Patients', '/patients'], ['Contact', '/contact']]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={hospital.name}>
      <svg viewBox="0 0 40 40" className="size-10"><rect width="40" height="40" rx="12" fill="#2b63f6" /><path d="M16 9h8v7h7v8h-7v7h-8v-7H9v-8h7z" fill="#fff" /></svg>
      <span className="font-display text-2xl font-bold leading-none">Sankalp<span className="mt-0.5 block font-sans text-[10px] font-semibold tracking-wide opacity-60">Speciality Hospital</span></span>
    </Link>
  )
}

/* thumb-reach actions on phones */
export function MobileBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(scrollY > 420)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <div inert={!show} className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex items-center gap-2 rounded-full border border-white/15 bg-[#0b1440]/90 p-2 text-white shadow-[0_20px_40px_-12px_rgb(5_10_36/.7)] backdrop-blur-xl transition duration-500 md:hidden ${show ? '' : 'translate-y-32 opacity-0'}`}>
      <a href={tel(hospital.phones[0])} className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold"><Phone size={17} className="text-sky" />Call</a>
      <span className="h-6 w-px bg-white/15" />
      <Link to="/doctors" className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold"><Stethoscope size={17} className="text-sky" />Doctors</Link>
      <Link to="/contact" className="flex flex-[1.3] items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-semibold"><CalendarCheck size={17} />Book</Link>
    </div>
  )
}

export function Nav() {
  const { pathname } = useLocation()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  useEffect(() => { setOpen(false); setDrop(false) }, [pathname])
  useEffect(() => {
    const f = () => setSolid(scrollY > 20)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])
  const dark = !['/', '/about', '/doctors', '/patients'].includes(pathname) && !solid && !open && !drop
  return (
    <header onMouseLeave={() => setDrop(false)} onKeyDown={(e) => e.key === 'Escape' && setDrop(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${dark ? 'text-white' : 'text-ink'} ${solid || open || drop ? 'bg-white/95 shadow-[0_1px_0_rgb(11_20_64/.08)] backdrop-blur-xl' : ''}`}>
      <nav className={`${wrap} flex h-20 items-center justify-between`}>
        <Logo />
        <div className="hidden items-center gap-9 text-[15px] font-medium lg:flex">
          {links.map(([l, to]) => (
            <span key={to} className="flex items-center gap-1" onMouseEnter={() => setDrop(l === 'Departments')}>
              <NavLink to={to} className="link-line">{l}</NavLink>
              {l === 'Departments' && <button aria-label="Show departments" aria-expanded={drop} onClick={() => setDrop(!drop)}><ChevronDown size={15} className={`transition ${drop ? 'rotate-180' : ''}`} /></button>}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <a href={tel(hospital.phones[0])} className="hidden text-right leading-tight xl:block"><span className="block text-[11px] opacity-60">24 hour helpline</span><span className="font-display text-lg font-semibold">{hospital.phones[0]}</span></a>
          <Link to="/contact" className="liquid hidden rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white sm:block">Book appointment</Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="lg:hidden">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {drop && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.45, ease }} className="hidden overflow-hidden border-t border-ink/10 bg-white text-ink lg:block">
            <div className={`${wrap} grid grid-cols-4 gap-x-8 py-8`}>
              {departments.map((d) => <Link key={d.slug} to={`/departments/${d.slug}`} className="group border-b border-ink/10 py-4"><span className="font-display text-lg font-semibold transition group-hover:text-brand">{d.name}</span><span className="mt-1 block text-xs text-ink/55">{d.blurb}</span></Link>)}
            </div>
          </motion.div>
        )}
        {open && (
          <motion.div data-lenis-prevent initial={{ height: 0 }} animate={{ height: 'calc(100svh - 5rem)' }} exit={{ height: 0 }} transition={{ duration: 0.6, ease }} className="overflow-y-auto bg-[#050a24] text-white lg:hidden">
            <div className="flex min-h-full flex-col px-5 pb-8 pt-3">
              {links.map(([l, to], i) => (
                <motion.div key={to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}>
                  <NavLink to={to} onClick={() => setOpen(false)} className="group flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl aria-[current=page]:text-sky">{l}<ArrowUpRight size={20} className="text-white/35" /></NavLink>
                </motion.div>
              ))}
              <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
                <a href={tel(hospital.phones[0])} className="flex items-center justify-center gap-2 rounded-full border border-white/25 py-4 text-sm font-semibold"><Phone size={16} />Call now</a>
                <Link to="/contact" onClick={() => setOpen(false)} className="flex items-center justify-center rounded-full bg-brand py-4 text-sm font-semibold">Book visit</Link>
              </div>
              <p className="mt-4 text-center text-xs text-white/45">Emergency care, 24 hours a day</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* Footer now lives in ./footer (see src/components/footer/Footer.jsx) so each
   part of it — contact dock, link columns, signature, bottom bar — is its own file. */
