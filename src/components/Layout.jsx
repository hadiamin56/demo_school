import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from './motion.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Icon from './Icon.jsx'
import { CONTACT } from '../data/site.js'
import SeasonFX from './SeasonFX.jsx'
import ThemeSwitcher from './ThemeSwitcher.jsx'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-peach via-berry to-coral" />
}
function Floating() {
  const [show, setShow] = useState(false)
  useEffect(() => { const f = () => setShow(scrollY > 600); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {show && <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="grid size-12 place-items-center rounded-full bg-maroon text-white shadow-lg"><Icon name="up" className="size-6" /></motion.button>}
      </AnimatePresence>
      <motion.a initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: 'spring' }} whileHover={{ scale: 1.1 }} href={`https://wa.me/${CONTACT.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20tour`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40" /><Icon name="whatsapp" className="relative size-7" />
      </motion.a>
    </div>
  )
}
export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a href="#main" className="absolute -left-[999px] top-2 z-[100] rounded-lg bg-white px-4 py-2 focus:left-2">Skip to content</a>
      <ScrollProgress />
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main key={pathname} id="main" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <Floating />
      <SeasonFX />
      <ThemeSwitcher />
    </>
  )
}
