import { useState } from 'react'
import { motion, AnimatePresence } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Section } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { events } from '../data/misc.js'

const cats = ['All', 'Celebrations', 'Learning', 'Parents']
export default function Events() {
  const [f, setF] = useState('All')
  const list = events.filter((e) => f === 'All' || e.cat === f)
  return (
    <>
      <PageHero tag="What’s on" title="Events & celebrations" crumb="Events" sub="Festivals, performances and learning days that bring our community together." />
      <Section className="!pt-2">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {cats.map((c) => <button key={c} onClick={() => setF(c)} className={`relative rounded-full px-5 py-2.5 font-semibold shadow-[0_2px_0_#eadfd7] transition ${f === c ? 'text-white' : 'bg-white hover:bg-sun'}`}>{f === c && <motion.span layoutId="evpill" className="absolute inset-0 rounded-full bg-maroon" />}<span className="relative">{c}</span></button>)}
          </div>
          <motion.div layout className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {list.map((e) => (
                <motion.article key={e.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ x: 6 }} className="grid grid-cols-[84px_1fr] items-center gap-5 rounded-[28px] bg-white p-4 pr-6 shadow-soft sm:grid-cols-[96px_1fr_auto]">
                  <div className={`rounded-[22px] py-3.5 text-center leading-none ${e.color}`}><b className="block font-display text-4xl font-medium">{e.d}</b><span className="text-xs font-bold uppercase tracking-[0.12em]">{e.m}</span></div>
                  <div><h3 className="mb-1 text-xl">{e.title}</h3><p className="text-[0.92rem] opacity-80">{e.desc}</p>
                    <div className="mt-2 flex flex-wrap gap-4 text-[0.82rem] opacity-75"><span className="flex items-center gap-1.5"><Icon name="clock" className="size-4" />{e.time}</span><span className="flex items-center gap-1.5"><Icon name="pin" className="size-4" />{e.place}</span></div></div>
                  <span className="hidden rounded-full bg-cream px-3.5 py-1.5 text-xs font-bold sm:block">{e.cat}</span>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </Section>
    </>
  )
}
