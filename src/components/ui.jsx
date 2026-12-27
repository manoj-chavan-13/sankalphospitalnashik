import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const ease = [0.22, 1, 0.36, 1]
export const wrap = 'mx-auto max-w-7xl px-5 md:px-8'

export function Reveal({ children, delay = 0, y = 48, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 1, delay, ease }}>
      {children}
    </motion.div>
  )
}

export function Words({ text, delay = 0, className = '' }) {
  return text.split(' ').map((w, i) => (
    <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span className={`inline-block ${className}`} initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: delay + i * 0.07, ease }}>{w}</motion.span>
    </span>
  ))
}

export function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false)
  useEffect(() => setBad(false), [src])
  if (bad) return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-frost via-sky to-brand ${className}`} />
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
}

/* curtain-style image reveal with scroll parallax */
export function Photo({ src, alt, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const seen = useInView(ref, { once: true })
  return (
    <motion.div ref={ref} className={className}>
      <motion.div className="relative h-full w-full overflow-hidden rounded-[inherit]" initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: seen ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }} transition={{ duration: 1.2, ease }}>
        <motion.div style={{ y }} className="absolute -inset-y-[9%] inset-x-0"><Img src={src} alt={alt} className="h-full w-full" /></motion.div>
      </motion.div>
    </motion.div>
  )
}

export function Count({ to, suffix = '' }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (reduce) return setV(to)
    const c = animate(0, to, { duration: 2.2, ease, onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [seen, to, reduce])
  return <span ref={ref} className="tabular-nums">{v.toLocaleString('en-IN')}{suffix}</span>
}

export function Button({ to, href, children, variant = 'blue', className = '' }) {
  const look = { blue: 'bg-brand text-white', white: 'bg-white text-ink', line: 'ring-1 ring-current' }[variant]
  const cls = `liquid group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition-colors duration-500 ${look} ${className}`
  const inner = <>{children}<ArrowRight size={16} className="transition group-hover:translate-x-1" /></>
  return to ? <Link to={to} className={cls}>{inner}</Link> : <a href={href} className={cls}>{inner}</a>
}
