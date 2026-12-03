import { asset } from '../lib/asset.js'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from './motion.jsx'
import Icon from './Icon.jsx'
import { Button } from './ui.jsx'
import { SCHOOL, NAV_DISCOVER, NAV_FAMILIES } from '../data/site.js'

export const Logo = ({ light }) => (
  <Link to="/" className="flex items-center gap-2.5 font-display text-[1.45rem] font-semibold sm:text-[1.6rem]">
    <i className="grid size-[26px] animate-spin-slow place-items-center rounded-full border-[3px] border-peach after:size-1.5 after:rounded-full after:bg-peach after:content-['']" />
    <span className={light ? 'text-white' : ''}>{SCHOOL}</span>
  </Link>
)
const main = [['About', '/about'], ['Programs', '/programs'], ['Admissions', '/admissions'], ['News', '/news'], ['Contact', '/contact']]
const linkCls = ({ isActive }) => `py-2 transition hover:opacity-60 ${isActive ? 'font-bold' : ''}`

function MegaList({ title, items }) {
  return (
    <div>
      <h6 className="mb-3 text-[0.72rem] font-bold uppercase tracking-[0.14em] opacity-55">{title}</h6>
      <ul className="grid gap-2">
        {items.map(([t, to]) => (
          <li key={to}><Link to={to} className="inline-block whitespace-nowrap transition hover:translate-x-1 hover:opacity-70">{t}</Link></li>
        ))}
      </ul>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); setMobile(false) }, [pathname])
  useEffect(() => {
    const f = () => setScrolled(scrollY > 20)
    f(); addEventListener('scroll', f, { passive: true })
    const k = (e) => e.key === 'Escape' && (setOpen(false), setMobile(false))
    addEventListener('keydown', k)
    return () => { removeEventListener('scroll', f); removeEventListener('keydown', k) }
  }, [])

  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="sticky top-3 z-50 hidden px-4 lg:block">
      <div className={`relative mx-auto mt-3 flex max-w-[1200px] items-center justify-between rounded-full bg-white py-2.5 pl-5 pr-3 transition-shadow duration-300 ${scrolled ? 'shadow-[0_10px_30px_rgb(79_37_48/0.14)]' : 'shadow-[0_4px_20px_rgb(79_37_48/0.05)]'}`}>
        <Logo />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          <div className="relative" onMouseLeave={() => setOpen(false)}>
            <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)} onMouseEnter={() => setOpen(true)} className="flex items-center gap-1.5 py-2 transition hover:opacity-60">
              Pages <motion.span animate={{ rotate: open ? 180 : 0 }}><Icon name="chevron" className="size-4" /></motion.span>
            </button>
            <AnimatePresence>
              {open && (
                <motion.div initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }} transition={{ duration: 0.22 }}
                  className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-6">
                  <div className="grid grid-cols-[auto_auto_250px] gap-9 rounded-3xl border border-[#f0e6df] bg-white p-7 shadow-lift">
                    <MegaList title="Discover" items={NAV_DISCOVER} />
                    <MegaList title="Families" items={NAV_FAMILIES} />
                    <Link to="/admissions" className="group relative flex min-h-[280px] items-end overflow-hidden rounded-[20px] text-white">
                      <img src={asset('images/04_teacher_and_child.jpg')} alt="" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-110" />
                      <span className="absolute inset-0 bg-gradient-to-t from-maroon-dark/90 to-transparent to-65%" />
                      <span className="relative grid p-4"><b className="font-display text-lg">Admissions open</b><small className="opacity-85">2026–27 · limited seats</small></span>
                      <span className="absolute right-3.5 top-3.5 grid size-9 place-items-center rounded-full bg-white text-maroon transition group-hover:rotate-[-35deg]"><Icon name="arrow" className="size-4" /></span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {main.map(([t, to]) => <NavLink key={to} to={to} className={linkCls}>{t}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><Button to="/contact" className="!py-3 !shadow-none hover:!translate-y-[-1px]">Schedule a tour</Button></div>
          <button className="grid size-11 place-items-center rounded-full lg:hidden" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            <Icon name={mobile ? 'close' : 'menu'} className="size-7" />
          </button>
        </div>
        <AnimatePresence>
          {mobile && (
            <motion.div initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, y: -10, height: 0 }}
              className="absolute inset-x-0 top-full mt-2 max-h-[75vh] overflow-auto rounded-3xl bg-white shadow-lift lg:hidden">
              <div className="grid gap-1 p-6">
                {main.map(([t, to]) => <NavLink key={to} to={to} className="rounded-xl px-3 py-2.5 text-lg font-medium hover:bg-cream">{t}</NavLink>)}
                <p className="mt-3 px-3 text-xs font-bold uppercase tracking-widest opacity-50">More pages</p>
                <div className="grid grid-cols-2 gap-1">
                  {[...NAV_DISCOVER, ...NAV_FAMILIES].map(([t, to]) => <Link key={to} to={to} className="rounded-xl px-3 py-2 text-sm hover:bg-cream">{t}</Link>)}
                </div>
                <Button to="/contact" className="mt-4 justify-center">Schedule a tour</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
