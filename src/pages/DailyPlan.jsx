import { useState } from 'react'
import { motion, AnimatePresence, Stagger, Item } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Section } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { dailyPlan } from '../data/misc.js'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
export default function DailyPlan() {
  const [d, setD] = useState(days[0])
  return (
    <>
      <PageHero title={<>A Day Full of<br />Learning &amp; Fun</>} crumb="Daily Plan" />
      <Section className="!pt-2">
        <div className="mx-auto mb-9 flex w-max max-w-full gap-1.5 overflow-x-auto rounded-full bg-sand p-1.5">
          {days.map((x) => (
            <button key={x} onClick={() => setD(x)} className={`relative shrink-0 rounded-full px-3.5 py-2.5 font-semibold transition sm:px-5 ${d === x ? 'text-white' : 'hover:bg-white/60'}`}>
              {d === x && <motion.span layoutId="daytab" className="absolute inset-0 rounded-full bg-maroon" />}<span className="relative"><span className="sm:hidden">{x.slice(0, 3)}</span><span className="hidden sm:inline">{x}</span></span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={d} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }} className="mx-auto grid max-w-[820px] gap-4">
            {dailyPlan.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className={`rounded-[28px] p-8 ${s.color}`}>
                <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold tracking-wider">{s.time}</span>
                <h3 className="mb-2 mt-3 text-2xl">{s.title}</h3><p className="opacity-85">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">{s.points.map((p) => <li key={p} className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-maroon text-white"><Icon name="check" className="size-3 stroke-[3.5]" /></span>{p}</li>)}</ul>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Section>
    </>
  )
}
