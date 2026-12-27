import { ArrowUpRight } from 'lucide-react'
import { hospital, tel } from '../../data'
import { mapLink } from './footerData'
import { FooterHeading } from './FooterHeading'

export function FooterReachUs() {
  return (
    <div>
      <FooterHeading>Reach us</FooterHeading>
      <p className="mt-6 text-sm leading-7 text-white/60">{hospital.address}</p>
      <div className="mt-4 space-y-2">
        {[...hospital.phones, hospital.mobile].map((p) => (
          <a key={p} href={tel(p)} className="block font-display text-lg hover:text-sky">{p}</a>
        ))}
      </div>
      <a href={mapLink} className="liquid mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition-colors before:!bg-brand">
        Get directions <ArrowUpRight size={15} />
      </a>
    </div>
  )
}
