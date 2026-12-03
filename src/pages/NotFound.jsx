import { motion } from '../components/motion.jsx'
import { Button } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center overflow-hidden py-16 text-center">
      <div className="container-x">
        <h1 className="flex items-center justify-center gap-[0.05em] text-[clamp(7rem,24vw,16rem)] leading-[0.9]">
          <motion.span initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.6 }}>4</motion.span>
          <motion.i animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }} className="relative inline-block size-[0.78em] rounded-full border-[0.16em] border-peach after:absolute after:left-1/2 after:top-1/2 after:size-[0.14em] after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-peach after:content-['']" />
          <motion.span initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.6, delay: 0.15 }}>4</motion.span>
        </h1>
        <h2 className="mb-3 mt-2 text-3xl">Oops! This page went out to play.</h2>
        <p className="mb-7 opacity-80">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="flex flex-wrap justify-center gap-3"><Button to="/" arrow>Back to home</Button><Button to="/contact" variant="ghost">Contact us</Button></div>
      </div>
    </section>
  )
}
