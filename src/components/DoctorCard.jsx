import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Img } from './ui'
import { doctorGroupTheme, defaultDoctorTheme } from './doctorTheme'

const initials = (n) => n.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')

export default function DoctorCard({ d }) {
  const theme = doctorGroupTheme[d.group] || defaultDoctorTheme
  const Icon = theme.icon
  return (
    <Link to={`/contact?doctor=${encodeURIComponent(d.name)}`} className="group block max-md:flex max-md:items-center max-md:gap-4 max-md:rounded-3xl max-md:bg-white max-md:p-3 max-md:shadow-[0_20px_40px_-30px_rgb(11_20_64/.5)]">
      <div className={`relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-3xl bg-gradient-to-b max-md:w-24 max-md:shrink-0 max-md:rounded-t-[3rem] max-md:rounded-b-2xl ${theme.gradient}`}>
        {d.photo ? <Img src={d.photo} alt={d.name} className="h-full w-full transition duration-700 group-hover:scale-105" /> : (
          <div className="relative grid h-full place-items-center">
            <Icon size={200} strokeWidth={1} className="absolute text-white/10 max-md:size-20" />
            <span className="absolute size-72 animate-liquid border border-white/20 max-md:hidden" />
            <span className="absolute size-56 animate-liquid border border-white/30 [animation-delay:-3s] max-md:hidden" />
            <span className="relative font-display text-7xl font-light text-white max-md:text-2xl">{initials(d.name)}</span>
            {d.group && <span className="absolute left-5 top-5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/70 max-md:hidden">{d.group}</span>}
          </div>
        )}
        <span className="absolute inset-x-4 bottom-4 flex translate-y-24 items-center justify-between rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-ink transition duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0 max-md:hidden">Book a visit <ArrowRight size={16} /></span>
      </div>
      <div className="min-w-0 max-md:flex-1">
      <h3 className="mt-5 text-2xl max-md:mt-0 max-md:text-lg">{d.name}</h3>
      <p className="text-sm font-semibold text-brand">{d.role}</p>
      <p className="mt-2 text-sm text-ink/55 max-md:mt-0.5 max-md:text-xs">{d.qual}</p>
      <p className="mt-3 border-t border-ink/10 pt-3 text-sm text-ink/70 max-md:mt-2 max-md:pt-2 max-md:text-xs">{d.exp ? `${d.exp} years experience. ` : ''}Fee: {d.fee || 'please call'}</p>
      </div>
      <ArrowRight size={18} className="mr-1 shrink-0 text-brand md:hidden" />
    </Link>
  )
}
