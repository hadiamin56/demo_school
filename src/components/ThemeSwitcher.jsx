import { useState } from 'react'
import { motion, AnimatePresence } from './motion.jsx'
import Icon from './Icon.jsx'
import { useTheme, THEMES } from '../theme/ThemeContext.jsx'

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const cur = THEMES.find((t) => t.id === theme)
  return (
    <div className="fixed bottom-4 left-4 z-[56]">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 14, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.94 }} transition={{ duration: 0.2 }}
            className="absolute bottom-16 left-0 w-60 origin-bottom-left rounded-3xl border border-[#f0e6df] bg-white p-3 shadow-lift" role="menu" aria-label="Choose a season theme">
            <p className="px-2 pb-2 pt-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] opacity-55">Season theme</p>
            {THEMES.map((t) => (
              <button key={t.id} role="menuitemradio" aria-checked={theme === t.id} onClick={() => { setTheme(t.id); setOpen(false) }}
                className={`relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${theme === t.id ? 'bg-cream' : 'hover:bg-cream/70'}`}>
                <span className="grid size-10 place-items-center rounded-xl" style={{ background: t.swatch[0] }}><Icon name={t.icon} className="size-5" /></span>
                <span className="flex-1 leading-tight"><b className="block">{t.label}</b><small className="opacity-65">{t.hint}</small></span>
                <span className="flex">{t.swatch.map((c, i) => <i key={c} className={`size-3.5 rounded-full border-2 border-white ${i ? '-ml-1.5' : ''}`} style={{ background: c }} />)}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={`Season theme: ${cur.label}`}
        className="flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 font-semibold shadow-lift">
        <span className="grid size-9 place-items-center rounded-full" style={{ background: cur.swatch[0] }}>
          <motion.span key={theme} initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }}><Icon name={cur.icon} className="size-5" /></motion.span>
        </span>
        <span className="hidden text-sm sm:block">{cur.label}</span>
      </motion.button>
    </div>
  )
}
