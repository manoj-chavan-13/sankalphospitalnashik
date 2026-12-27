import { departments, hospital } from '../../data'

function Ticker() {
  const reps = [0, 1]
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-white/10 py-3">
      <div className="flex w-max animate-marquee gap-3 [animation-duration:38s] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        {reps.flatMap((r) => departments.map((d) => (
          <span key={r + d.slug} className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/45">{d.name}</span>
        )))}
      </div>
    </div>
  )
}

export function FooterSignature() {
  return (
    <div className="relative">
      <Ticker />
      <p aria-hidden="true" className="relative select-none bg-gradient-to-b from-white/25 via-sky/10 to-transparent bg-clip-text text-center font-display text-[22vw] font-bold leading-[0.82] tracking-tight text-transparent">
        {hospital.name.split(' ')[0]}
      </p>
    </div>
  )
}
