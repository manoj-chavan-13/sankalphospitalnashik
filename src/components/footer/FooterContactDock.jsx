import { ArrowUpRight } from 'lucide-react'
import { footerContacts } from './footerData'

/* Floats half over the section above, so it reads as a quick-contact dock rather than a plain row of cards. */
export function FooterContactDock() {
  return (
    <div className="relative z-10 -mt-10 md:-mt-16 lg:-mt-20">
      <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_55px_90px_-45px_rgb(5_10_36/.9)] backdrop-blur-xl max-md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
        {footerContacts.map(({ icon: Icon, label, value, href }) => (
          <a key={label} href={href} className="group relative bg-[#0a1134] p-6 max-md:min-w-0 max-md:p-4 transition-colors duration-500 hover:bg-brand">
            <ArrowUpRight size={15} className="absolute right-5 top-6 text-white/0 transition duration-500 group-hover:text-white/70 max-md:hidden" />
            <span className="grid size-11 place-items-center rounded-full bg-white/10 text-sky transition duration-500 group-hover:bg-white group-hover:text-brand">
              <Icon size={19} />
            </span>
            <span className="mt-6 block text-xs text-white/50 group-hover:text-white/75">{label}</span>
            <span className="mt-1 block max-md:[overflow-wrap:anywhere] break-words font-display text-lg font-semibold max-md:text-sm">{value}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
