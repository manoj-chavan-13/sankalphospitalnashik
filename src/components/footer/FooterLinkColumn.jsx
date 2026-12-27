import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { FooterHeading } from './FooterHeading'

/* A native <details> disclosure: collapsible on phones to save vertical space,
   always open and non-interactive from the lg breakpoint up. No JS state needed. */
export function FooterLinkColumn({ title, items }) {
  return (
    <details open className="group/col border-b border-white/10 pb-5 lg:border-0 lg:pb-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 [&::-webkit-details-marker]:hidden lg:pointer-events-none lg:cursor-default">
        <FooterHeading>{title}</FooterHeading>
        <ChevronDown size={16} className="shrink-0 text-white/40 transition duration-300 group-open/col:rotate-180 lg:hidden" />
      </summary>
      <nav aria-label={title}>
        <ul className="mt-6 space-y-3.5 text-sm text-white/60">
          {items.map(([label, to]) => (
            <li key={to}>
              <Link to={to} className="group inline-flex items-center gap-2 transition duration-300 hover:translate-x-1.5 hover:text-white">
                {label}
                <ArrowUpRight size={14} className="shrink-0 text-sky opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  )
}
