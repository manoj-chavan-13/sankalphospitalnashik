import { motion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { hospital } from '../../data'
import { wrap } from '../ui'

export function FooterBottomBar() {
  const { scrollYProgress } = useScroll()
  return (
    <div className={`${wrap} flex flex-col items-center justify-between gap-5 py-7 text-center text-xs text-white/50 max-md:pb-28 md:flex-row md:text-left`}>
      <div>
        <p>© {new Date().getFullYear()} {hospital.legal}. All rights reserved.</p>
        <p className="mt-1">Website information is general and does not replace a doctor’s advice.{hospital.showDraftNote && ' Draft design awaiting hospital confirmation; photos are stock images.'}</p>
      </div>
      <button onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} className="group flex shrink-0 items-center gap-3 font-semibold text-white">
        Back to top
        {/* the ring's progress tracks real scroll position, not a fixed animation */}
        <span className="relative grid size-11 place-items-center">
          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
            <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            <motion.circle cx="22" cy="22" r="19" fill="none" stroke="#7ea6ff" strokeWidth="2" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
          </svg>
          <span className="grid size-8 place-items-center rounded-full bg-brand text-white transition duration-500 group-hover:-translate-y-1"><ArrowUp size={16} /></span>
        </span>
      </button>
    </div>
  )
}
