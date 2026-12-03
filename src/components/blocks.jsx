import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from './motion.jsx'
import Icon from './Icon.jsx'
import { Tag } from './ui.jsx'

const doodles = [
  { c: 'left-[8%] top-[18%]', d: 0, svg: <svg width="64" height="64" viewBox="0 0 64 64"><path d="M32 4l8 18 20 2-15 13 5 20-18-10-18 10 5-20L4 24l20-2z" fill="#f9e8a0" stroke="#f0c9a0" strokeWidth="2" strokeLinejoin="round" /></svg> },
  { c: 'right-[9%] top-[14%]', d: -2, svg: <svg width="70" height="70" viewBox="0 0 70 70"><g fill="#ecdcdc"><circle cx="35" cy="14" r="13" /><circle cx="56" cy="35" r="13" /><circle cx="35" cy="56" r="13" /><circle cx="14" cy="35" r="13" /></g><circle cx="35" cy="35" r="10" fill="#f9e8a0" /></svg> },
  { c: 'left-[14%] bottom-[12%]', d: -4, svg: <svg width="90" height="30" viewBox="0 0 90 30"><path d="M3 20 Q15 2 27 15 T51 15 T75 15 T87 12" fill="none" stroke="#dfe6c6" strokeWidth="7" strokeLinecap="round" /></svg> },
  { c: 'right-[13%] bottom-[18%]', d: -1, svg: <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="22" fill="none" stroke="#dce4f2" strokeWidth="9" /></svg> },
]
export const Doodles = () => doodles.map((x, i) => <span key={i} className={`pointer-events-none absolute -z-10 hidden animate-float md:block ${x.c}`} style={{ animationDelay: `${x.d}s` }}>{x.svg}</span>)

export function PageHero({ tag, title, sub, crumb }) {
  return (
    <section className="relative isolate overflow-hidden pb-10 pt-6 text-center md:pb-28 md:pt-20 md:[clip-path:ellipse(75%_100%_at_50%_0)]">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_15%_30%,color-mix(in_srgb,var(--color-sun)_75%,transparent),transparent_40%),radial-gradient(circle_at_85%_20%,color-mix(in_srgb,var(--color-sky)_75%,transparent),transparent_40%),radial-gradient(circle_at_70%_80%,color-mix(in_srgb,var(--color-blush)_70%,transparent),transparent_40%)]" />
      <Doodles />
      <div className="container-x">
        <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} aria-label="Breadcrumb" className="mx-auto mb-5 hidden w-max max-w-full items-center gap-2.5 rounded-full bg-white px-4 py-1.5 text-sm md:flex shadow-[0_2px_0_#eadfd7]">
          <Link to="/" className="hover:opacity-60">Home</Link><span className="opacity-40">/</span><b className="font-semibold">{crumb || title}</b>
        </motion.nav>
        {tag && <div><Tag>{tag}</Tag></div>}
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="gradient-text pb-1 text-[clamp(2rem,6vw,4.5rem)]">{title}</motion.h1>
        {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mx-auto mt-3 max-w-xl text-base opacity-85 md:mt-4 md:text-lg">{sub}</motion.p>}
      </div>
    </section>
  )
}

export function Accordion({ items, className = '' }) {
  const [open, setOpen] = useState(null)
  return (
    <div className={`grid gap-3.5 ${className}`}>
      {items.map((it, i) => (
        <div key={it.q} className="overflow-hidden rounded-3xl border border-[#f0e6df] bg-white shadow-[0_6px_18px_rgb(79_37_48/0.04)] transition hover:shadow-soft">
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold">
            {it.q}
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid size-8 shrink-0 place-items-center rounded-full bg-sun text-xl leading-none">+</motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                <p className="px-6 pb-5 text-[0.95rem] opacity-80">{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function Marquee({ words }) {
  const row = [...words, ...words]
  return (
    <div aria-hidden="true" className="-mx-5 -rotate-[1.2deg] overflow-hidden whitespace-nowrap bg-maroon py-4 text-white">
      <div className="inline-flex animate-marquee gap-8 font-display text-2xl">
        {row.map((w, i) => <span key={i} className="inline-flex items-center gap-8">{w}<Icon name="sparkle" className="size-4 text-peach" /></span>)}
      </div>
    </div>
  )
}

export function Lightbox({ src, onClose }) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[200] grid place-items-center bg-black/80 p-6 backdrop-blur-sm" role="dialog" aria-modal="true">
          <button aria-label="Close" className="absolute right-5 top-5 text-white"><Icon name="close" className="size-8" /></button>
          <motion.img initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} src={src} alt="" className="max-h-full max-w-full rounded-2xl" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
