import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from './motion.jsx'
import Icon from './Icon.jsx'
import { NAV_DISCOVER, NAV_FAMILIES, CONTACT, SCHOOL } from '../data/site.js'
import { useTheme, THEMES } from '../theme/ThemeContext.jsx'

const TITLES = Object.fromEntries([...NAV_DISCOVER, ...NAV_FAMILIES, ['Contact', '/contact'], ['Terms', '/terms'], ['Privacy', '/privacy']].map(([t, to]) => [to, t]))
const DETAIL = { '/programs': 'Program', '/news': 'Article', '/teachers': 'Teacher' }
const pageTitle = (path) => {
  if (TITLES[path]) return TITLES[path].replace('Our ', '')
  const seg = '/' + path.split('/')[1]
  return DETAIL[seg] || TITLES[seg] || SCHOOL
}

/** Android-style top app bar: logo on home, back arrow + title elsewhere */
export function AppBar() {
  const { pathname } = useLocation()
  const nav = useNavigate()
  const home = pathname === '/'
  const back = () => {
    if (window.history.state?.idx > 0) nav(-1)
    else nav(pathname.split('/').length > 2 ? '/' + pathname.split('/')[1] : '/')
  }
  return (
    <header className="sticky top-0 z-50 border-b border-maroon/5 bg-white/90 pt-[env(safe-area-inset-top)] backdrop-blur-xl lg:hidden">
      <div className="flex h-14 items-center gap-1 px-2">
        <AnimatePresence initial={false} mode="popLayout">
          {!home && (
            <motion.button key="back" initial={{ opacity: 0, x: -12, width: 0 }} animate={{ opacity: 1, x: 0, width: 44 }} exit={{ opacity: 0, x: -12, width: 0 }} transition={{ duration: 0.2 }}
              onClick={back} aria-label="Go back" className="press grid size-11 shrink-0 place-items-center rounded-full">
              <Icon name="back" className="size-6" />
            </motion.button>
          )}
        </AnimatePresence>
        <div className={`min-w-0 flex-1 ${home ? 'pl-3' : ''}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={home ? 'logo' : pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
              {home ? (
                <span className="flex items-center gap-2.5 font-display text-[1.4rem] font-semibold">
                  <i className="grid size-6 animate-spin-slow place-items-center rounded-full border-[3px] border-peach after:size-1.5 after:rounded-full after:bg-peach after:content-['']" />{SCHOOL}
                </span>
              ) : <h1 className="truncate font-display text-xl font-medium !leading-tight">{pageTitle(pathname)}</h1>}
            </motion.div>
          </AnimatePresence>
        </div>
        <a href={`tel:${CONTACT.mobile.replace(/\s/g, '')}`} aria-label="Call us" className="press grid size-11 shrink-0 place-items-center rounded-full"><Icon name="phone" className="size-[22px]" /></a>
      </div>
    </header>
  )
}

const TABS = [['Home', '/', 'home'], ['Programs', '/programs', 'book'], ['Admissions', '/admissions', 'users'], ['News', '/news', 'news']]

function MoreSheet({ open, onClose }) {
  const { theme, setTheme } = useTheme()
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  const items = [...NAV_DISCOVER.slice(1), ...NAV_FAMILIES.filter(([, t]) => t !== '/news'), ['Contact', '/contact']].filter(([, to]) => !['/programs', '/admissions'].includes(to))
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="bd" className="fixed inset-0 z-[70] bg-maroon-dark/45 backdrop-blur-[2px] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div key="sheet" role="dialog" aria-label="More" className="fixed inset-x-0 bottom-0 z-[71] max-h-[85dvh] overflow-y-auto rounded-t-[28px] bg-white pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-lift lg:hidden"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }} onDragEnd={(_, i) => (i.offset.y > 90 || i.velocity.y > 500) && onClose()}>
            <div className="sticky top-0 z-10 grid place-items-center bg-white pb-1 pt-3"><span className="h-1.5 w-11 rounded-full bg-maroon/15" /></div>
            <div className="px-4 pt-1">
              <div className="grid grid-cols-2 gap-2.5">
                <a href={`tel:${CONTACT.mobile.replace(/\s/g, '')}`} className="press flex items-center justify-center gap-2 rounded-2xl bg-maroon py-3 font-semibold text-white"><Icon name="phone" className="size-5" />Call us</a>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="press flex items-center justify-center gap-2 rounded-2xl bg-[#25d366] py-3 font-semibold text-white"><Icon name="whatsapp" className="size-5" />WhatsApp</a>
              </div>
              <p className="mb-2 mt-5 text-[0.7rem] font-bold uppercase tracking-[0.14em] opacity-50">Explore</p>
              <div className="grid grid-cols-3 gap-2">
                {items.map(([t, to], i) => (
                  <motion.div key={to} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 + i * 0.015 }}>
                    <Link to={to} onClick={onClose} className="press flex h-full min-h-[3.4rem] items-center justify-center rounded-2xl bg-cream px-2 text-center text-[0.84rem] font-semibold leading-tight">{t}</Link>
                  </motion.div>
                ))}
              </div>
              <p className="mb-2 mt-5 text-[0.7rem] font-bold uppercase tracking-[0.14em] opacity-50">Season theme</p>
              <div className="grid grid-cols-4 gap-2">
                {THEMES.map((t) => (
                  <button key={t.id} onClick={() => setTheme(t.id)} aria-pressed={theme === t.id}
                    className={`press grid place-items-center gap-1 rounded-2xl py-2.5 text-xs font-semibold ring-2 transition ${theme === t.id ? 'ring-maroon' : 'ring-transparent'}`} style={{ background: t.swatch[0] }}>
                    <Icon name={t.icon} className="size-5" />{t.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/** Material-style bottom navigation with a sliding active pill */
export function BottomNav() {
  const { pathname } = useLocation()
  const [more, setMore] = useState(false)
  useEffect(() => setMore(false), [pathname])
  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to))
  const inTabs = TABS.some(([, to]) => isActive(to))
  const Tab = ({ active, icon, label, ...p }) => {
    const Comp = p.to ? NavLink : 'button'
    return (
      <Comp {...p} className="press relative flex flex-1 flex-col items-center gap-0.5 pb-1 pt-2 text-[0.7rem] font-semibold" aria-current={active ? 'page' : undefined}>
        <span className="relative grid h-8 w-16 place-items-center">
          {active && <motion.span layoutId="navpill" className="absolute inset-0 rounded-full bg-peach/60" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <motion.span className="relative" animate={{ scale: active ? 1.12 : 1, y: active ? -1 : 0 }}><Icon name={icon} className="size-[22px]" /></motion.span>
        </span>
        <span className={active ? 'opacity-100' : 'opacity-65'}>{label}</span>
      </Comp>
    )
  }
  return (
    <>
      <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-[60] flex border-t border-maroon/5 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgb(79_37_48/0.08)] backdrop-blur-xl lg:hidden">
        {TABS.map(([label, to, icon]) => <Tab key={to} to={to} end={to === '/'} active={isActive(to)} icon={icon} label={label} />)}
        <Tab type="button" onClick={() => setMore(true)} active={!inTabs || more} icon="grid" label="More" aria-haspopup="dialog" />
      </nav>
      <MoreSheet open={more} onClose={() => setMore(false)} />
    </>
  )
}
