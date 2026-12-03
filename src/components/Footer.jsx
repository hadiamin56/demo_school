import { asset } from '../lib/asset.js'
import { Link } from 'react-router-dom'
import { Reveal, motion } from './motion.jsx'
import Icon from './Icon.jsx'
import { Button, Tag } from './ui.jsx'
import { Logo } from './Header.jsx'
import { CONTACT } from '../data/site.js'

const col = (title, items) => (
  <div>
    <h6 className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] opacity-55">{title}</h6>
    <ul className="grid gap-1.5">{items.map(([t, to]) => <li key={t}><Link to={to} className="opacity-85 transition hover:pl-1 hover:opacity-100">{t}</Link></li>)}</ul>
  </div>
)

export function CTA() {
  return (
    <section className="relative z-10 mt-2 md:-mb-28 md:mt-24">
      <div className="container-x">
        <Reveal scale={0.94}>
          <div className="relative grid overflow-hidden rounded-[28px] bg-gradient-to-br md:rounded-[40px] from-coral via-berry to-[#7b3a55] text-white shadow-[0_30px_70px_rgb(79_37_48/0.25)] md:grid-cols-[1.2fr_.8fr]">
            <motion.span className="absolute -bottom-36 -left-24 size-80 rounded-full bg-white/10" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 8, repeat: Infinity }} />
            <div className="relative p-7 sm:p-9 md:p-14">
              <Tag className="!border-transparent !bg-white/20 !shadow-none">Admissions 2026–27</Tag>
              <h2 className="text-[clamp(2rem,4vw,3.2rem)]">Give your child the<br />best start in life</h2>
              <p className="mb-5 mt-3 max-w-md text-[0.95rem] opacity-90 md:mb-7 md:mt-4 md:text-base">Come and see our classrooms, meet our teachers and watch children at play. Tours take just 30 minutes.</p>
              <div className="flex flex-wrap gap-3.5"><Button to="/contact" variant="light" arrow>Schedule a tour</Button><Button to="/admissions" variant="ghostw">How to apply</Button></div>
            </div>
            <div className="relative min-h-[150px] md:min-h-[230px]"><img src={asset('images/10_call_to_action_banner.jpg')} alt="" loading="lazy" className="absolute inset-0 size-full rounded-b-[40px] object-cover md:rounded-b-none md:rounded-l-[260px]" /></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <>
      <CTA />
      <footer className="bg-gradient-to-b from-maroon to-maroon-dark pb-8 pt-8 text-white md:pt-48">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 text-sm [&>div:not(:first-child)]:hidden md:[&>div:not(:first-child)]:block md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
            <div className="col-span-2 md:col-span-1">
              <Logo light />
              <p className="mt-4 leading-7 opacity-85">{CONTACT.address[0]},<br />{CONTACT.address[1]}<br /><br /><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="hover:underline">{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`} className="hover:underline">{CONTACT.email}</a></p>
              <div className="mt-5 flex gap-2.5">
                {['facebook', 'instagram', 'youtube'].map((n) => (
                  <motion.a key={n} href="#" aria-label={n} whileHover={{ y: -4, scale: 1.08 }} className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-peach hover:text-maroon"><Icon name={n} /></motion.a>
                ))}
              </div>
            </div>
            {col('Explore', [['Home', '/'], ['About Us', '/about'], ['Programs', '/programs'], ['Facilities', '/facilities'], ['Teachers', '/teachers'], ['Gallery', '/gallery']])}
            {col('Families', [['Admissions', '/admissions'], ['Daily Plan', '/daily-plan'], ['Weekly Menu', '/menu'], ['Events', '/events'], ['Parent Portal', '/portal'], ['FAQ', '/faq']])}
            <div>
              {col('Programs', [['Sensory Play', '/programs/sensory-play'], ['Building Blocks', '/programs/building-blocks'], ['Story Time', '/programs/story-time'], ['Creative Arts', '/programs/creative-arts']])}
              <div className="mt-6">{col('Legal', [['Terms & Conditions', '/terms'], ['Privacy Policy', '/privacy']])}</div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-between md:mt-14 gap-3 border-t border-white/15 pt-6 text-sm opacity-70">
            <span>© {new Date().getFullYear()} Kindergarten. All rights reserved.</span><span>Made with care in Bengaluru</span>
          </div>
        </div>
      </footer>
    </>
  )
}
