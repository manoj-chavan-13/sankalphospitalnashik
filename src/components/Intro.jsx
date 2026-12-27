import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { hospital } from '../data'
import { ease } from './ui'

const beat = 'M0 40H150L170 40L182 22L196 62L214 6L232 74L246 40H262L274 30L286 40H440'
const words = ['Listening', 'Diagnosing', 'Healing']

/* opening screen: logo draws itself, heartbeat runs, then the panels lift away */
export default function Intro({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const c = animate(0, 100, { duration: 2.6, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)), onComplete: () => setTimeout(onDone, 250) })
    const esc = (e) => e.key === 'Escape' && onDone()
    addEventListener('keydown', esc)
    return () => { c.stop(); removeEventListener('keydown', esc); document.documentElement.style.overflow = overflow }
  }, [onDone])
  const word = words[Math.min(words.length - 1, Math.floor(n / 34))]
  return (
    <motion.div className="fixed inset-0 z-[100] text-white" exit={{ transition: { duration: 1.3 } }}>
      {/* two layers lift one after the other */}
      <motion.div className="absolute inset-0 bg-brand" exit={{ clipPath: 'ellipse(120% 0% at 50% 0%)', transition: { duration: 1.1, delay: 0.18, ease } }} initial={{ clipPath: 'ellipse(150% 150% at 50% 50%)' }} />
      <motion.div className="absolute inset-0 overflow-hidden bg-[#050a24]" exit={{ clipPath: 'ellipse(120% 0% at 50% 0%)', transition: { duration: 1.1, ease } }} initial={{ clipPath: 'ellipse(150% 150% at 50% 50%)' }}>
        <div className="absolute left-1/2 top-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2"><div className="size-full animate-liquid bg-brand/30 blur-[120px]" /></div>
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(circle,#000,transparent_70%)]" />
      </motion.div>

      <motion.div className="relative flex h-full flex-col items-center justify-center px-6" exit={{ opacity: 0, y: -60, transition: { duration: 0.45, ease } }}>
        <div className="relative grid size-28 place-items-center">
          {[0, 1].map((i) => <motion.span key={i} className="absolute inset-0 rounded-[2rem] border border-sky/50" initial={{ scale: 1, opacity: 0 }} animate={{ scale: 1.9, opacity: [0, 0.8, 0] }} transition={{ duration: 1.8, delay: 0.7 + i * 0.7, repeat: Infinity, ease: 'easeOut' }} />)}
          <motion.svg viewBox="0 0 40 40" className="size-28 drop-shadow-[0_20px_45px_rgb(43_99_246/.8)]" initial={{ scale: 0.6, rotate: -90, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 1.1, ease }}>
            <rect width="40" height="40" rx="12" fill="#2b63f6" />
            <motion.path d="M16 9h8v7h7v8h-7v7h-8v-7H9v-8h7z" stroke="#fff" strokeWidth="0.8" fill="#fff" initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }} transition={{ pathLength: { duration: 1.2, delay: 0.3 }, fillOpacity: { duration: 0.5, delay: 1.3 } }} />
          </motion.svg>
        </div>
        <p className="mt-9 flex font-display text-6xl font-bold tracking-tight md:text-8xl" aria-label={hospital.name}>
          {'Sankalp'.split('').map((l, i) => <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-2"><motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.5 + i * 0.07, duration: 0.9, ease }}>{l}</motion.span></span>)}
        </p>
        <motion.p className="text-sm font-semibold text-sky md:text-base" initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.2em' }} transition={{ delay: 1, duration: 1.2, ease }}>Speciality Hospital, Nashik</motion.p>
        <svg aria-hidden="true" viewBox="0 0 440 80" className="mt-8 w-full max-w-md overflow-visible" fill="none">
          <path d={beat} stroke="#fff" strokeOpacity="0.1" strokeWidth="2" />
          <motion.path d={beat} stroke="#7ea6ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_0_8px_#2b63f6]" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, delay: 0.3, ease: 'easeInOut' }} />
        </svg>
      </motion.div>

      <motion.div className="absolute inset-x-0 bottom-0 px-6 pb-8 md:px-12" exit={{ opacity: 0, transition: { duration: 0.3 } }}>
        <div className="flex items-end justify-between gap-6">
          <div><p className="text-sm text-white/50">{word}</p><button onClick={onDone} className="link-line mt-3 text-sm text-white/70">Skip intro</button></div>
          <p className="font-display text-6xl font-light tabular-nums md:text-8xl">{n}<span className="text-2xl text-sky">%</span></p>
        </div>
        <div className="mt-4 h-px bg-white/15"><div className="h-full bg-gradient-to-r from-brand to-white" style={{ width: n + '%' }} /></div>
      </motion.div>
    </motion.div>
  )
}
