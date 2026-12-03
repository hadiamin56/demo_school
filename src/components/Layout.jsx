import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from './motion.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Icon from './Icon.jsx'
import { CONTACT } from '../data/site.js'
import SeasonFX from './SeasonFX.jsx'
import ThemeSwitcher from './ThemeSwitcher.jsx'
import { AppBar, BottomNav } from './AppShell.jsx'

/** Desktop: cross-fade pages. Mobile: swap instantly (no lingering exit stage) */
function Presence({ mobile, children }) {
  return mobile ? <>{children}</> : <AnimatePresence mode="wait" initial={false}>{children}</AnimatePresence>
}
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-peach via-berry to-coral" />
}
function Floating() {
  const [show, setShow] = useState(false)
  useEffect(() => { const f = () => setShow(scrollY > 600); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-3 z-40 flex flex-col items-end gap-3 lg:bottom-4 lg:right-4">
      <AnimatePresence>
        {show && <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="hidden size-12 lg:grid place-items-center rounded-full bg-maroon text-white shadow-lg"><Icon name="up" className="size-6" /></motion.button>}
      </AnimatePresence>
      <motion.a initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: 'spring' }} whileHover={{ scale: 1.1 }} href={`https://wa.me/${CONTACT.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20tour`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="relative grid size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-lg lg:size-14">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40" /><Icon name="whatsapp" className="relative size-6 lg:size-7" />
      </motion.a>
    </div>
  )
}
export default function Layout() {
  const { pathname } = useLocation()
  const isMobile = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 1023px)').matches
  const enter = isMobile ? { x: 28 } : { y: 18 }
  useEffect(() => { scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return (
    <>
      <a href="#main" className="absolute -left-[999px] top-2 z-[100] rounded-lg bg-white px-4 py-2 focus:left-2">Skip to content</a>
      <ScrollProgress />
      <Header />
      <AppBar />
      <Presence mobile={isMobile}>
        <motion.main key={pathname} id="main" initial={{ opacity: isMobile ? 0.4 : 0, ...enter }} animate={{ opacity: 1, x: 0, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: isMobile ? 0.2 : 0.35, ease: [0.22, 1, 0.36, 1] }} className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
          <Suspense fallback={<div className="grid min-h-[60vh] place-items-center"><span className="size-9 animate-spin rounded-full border-4 border-peach border-t-maroon" /></div>}><Outlet /></Suspense>
        </motion.main>
      </Presence>
      <Footer />
      <BottomNav />
      <Floating />
      <SeasonFX />
      <div className="hidden lg:block"><ThemeSwitcher /></div>
    </>
  )
}
