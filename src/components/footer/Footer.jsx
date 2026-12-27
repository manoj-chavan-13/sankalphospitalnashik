import { departments } from '../../data'
import { wrap } from '../ui'
import { FooterDecor } from './FooterDecor'
import { FooterContactDock } from './FooterContactDock'
import { FooterBrand } from './FooterBrand'
import { FooterLinkColumn } from './FooterLinkColumn'
import { FooterReachUs } from './FooterReachUs'
import { FooterSignature } from './FooterSignature'
import { FooterBottomBar } from './FooterBottomBar'
import { hospitalLinks } from './footerData'

export default function Footer() {
  const departmentLinks = departments.map((d) => [d.name, '/departments/' + d.slug])
  return (
    <footer className="relative overflow-hidden rounded-t-[3rem] bg-[#050a24] text-white">
      <FooterDecor />

      <div className={`${wrap} relative pt-10 md:pt-14`}>
        <FooterContactDock />

        <div className="grid gap-12 pb-16 pt-12 max-md:grid-cols-2 max-md:gap-x-5 max-md:gap-y-10 max-md:pb-12 max-md:[&>:first-child]:col-span-2 max-md:[&>:last-child]:col-span-2 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.1fr_1.2fr]">
          <FooterBrand />
          <FooterLinkColumn title="Hospital" items={hospitalLinks} />
          <FooterLinkColumn title="Departments" items={departmentLinks} />
          <FooterReachUs />
        </div>
      </div>

      <FooterSignature />

      <div className="relative border-t border-white/10">
        <FooterBottomBar />
      </div>
    </footer>
  )
}
