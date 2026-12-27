import { ShieldCheck } from 'lucide-react'
import { Logo } from '../Layout'

export function FooterBrand() {
  return (
    <div>
      <Logo />
      <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">A multi-speciality hospital at Mumbai Naka, Nashik, bringing surgery, critical care and diagnostics together with round-the-clock emergency care.</p>
      <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold">
        <ShieldCheck size={17} className="text-sky" />
        NABH accredited hospital
      </p>
    </div>
  )
}
