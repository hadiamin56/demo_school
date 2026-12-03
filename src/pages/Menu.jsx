import { useState } from 'react'
import { motion, AnimatePresence } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Section } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { menu } from '../data/misc.js'

const days = Object.keys(menu)
const meals = [['Morning snack', 'snack', 'sun', 'bg-sun'], ['Lunch', 'lunch', 'apple', 'bg-sage'], ['Evening snack', 'evening', 'leaf', 'bg-blush']]
export default function Menu() {
  const [d, setD] = useState(days[0])
  return (
    <>
      <PageHero tag="Healthy kitchen" title={<>This week’s<br />menu</>} crumb="Weekly Menu" sub="Freshly cooked vegetarian meals, planned by a nutritionist. Allergies and special diets are always catered for." />
      <Section className="!pt-2">
        <div className="mx-auto mb-9 flex w-max max-w-full gap-0.5 sm:gap-1.5 overflow-x-auto rounded-full bg-sand p-1.5">
          {days.map((x) => <button key={x} onClick={() => setD(x)} className={`relative shrink-0 rounded-full px-2.5 py-2.5 font-semibold transition sm:px-5 ${d === x ? 'text-white' : 'hover:bg-white/60'}`}>{d === x && <motion.span layoutId="menutab" className="absolute inset-0 rounded-full bg-maroon" />}<span className="relative"><span className="sm:hidden">{x.slice(0, 3)}</span><span className="hidden sm:inline">{x}</span></span></button>)}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={d} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mx-auto grid max-w-[900px] gap-5 md:grid-cols-3">
            {meals.map(([t, k, ic, c], i) => (
              <motion.div key={k} initial={{ opacity: 0, y: 30, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -8, rotate: 1 }} className={`rounded-[30px] p-8 text-center ${c}`}>
                <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-white/80"><Icon name={ic} className="size-7" /></span>
                <small className="font-bold uppercase tracking-widest opacity-60">{t}</small><p className="mt-2 font-display text-xl">{menu[d][k]}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        <p className="mt-8 text-center text-sm opacity-65">Sample menu for illustration. Meals are nut-aware and prepared fresh each day.</p>
      </Section>
    </>
  )
}
