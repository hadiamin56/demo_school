import { useState } from 'react'
import Icon from './Icon.jsx'
import { motion } from './motion.jsx'

export const Field = ({ label, children }) => <label className="grid gap-1.5 text-sm font-semibold">{label}{children}</label>
export const Input = (p) => <input className="field" {...p} />

export function Chips({ label, options, name, value, onChange }) {
  const [inner, setInner] = useState(options[0])
  const v = value ?? inner
  const setV = (o) => { setInner(o); onChange?.(o) }
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup">
        {options.map((o) => (
          <button type="button" key={o} role="radio" aria-checked={v === o} name={name} onClick={() => setV(o)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium shadow-[0_2px_0_#eadfd7] transition ${v === o ? 'bg-maroon text-white' : 'bg-white hover:bg-sun'}`}>{o}</button>
        ))}
      </div>
    </div>
  )
}
export function Check({ children, className = '', checked, onChange }) {
  const [inner, setInner] = useState(false)
  const on = checked ?? inner
  const setOn = (v) => { setInner(v); onChange?.(v) }
  return (
    <button type="button" role="checkbox" aria-checked={on} onClick={() => setOn(!on)} className={`flex w-full items-center gap-3 rounded-3xl bg-white px-5 py-4 text-left font-medium shadow-soft transition hover:-translate-y-0.5 ${className}`}>
      <span className={`grid size-7 shrink-0 place-items-center rounded-lg transition ${on ? 'bg-maroon text-white' : 'bg-cream ring-2 ring-inset ring-[#d8c6bb]'}`}>
        {on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}><Icon name="check" className="size-4 stroke-[3.5]" /></motion.span>}
      </span>
      <span className={on ? 'line-through opacity-60' : ''}>{children}</span>
    </button>
  )
}
export function FileInput() {
  const [n, setN] = useState('')
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-2 shadow-[0_2px_0_#eadfd7]">
      <label className="cursor-pointer rounded-xl bg-sun px-4 py-2.5 font-semibold transition hover:bg-peach">Upload CV
        <input type="file" className="hidden" onChange={(e) => setN(e.target.files[0]?.name || '')} />
      </label>
      <span className="truncate text-sm opacity-60">{n || 'No file chosen'}</span>
    </div>
  )
}
export function FormShell({ thanks, children, className = '' }) {
  const [sent, setSent] = useState(false)
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className={`grid gap-4 rounded-[28px] bg-gradient-to-b from-sand2 to-sand p-5 sm:p-7 ${className}`}>
      {sent ? (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
          <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-sage"><Icon name="check" className="size-8" /></div>
          <h3 className="text-2xl">Thank you!</h3><p className="mt-1 opacity-80">{thanks}</p>
        </motion.div>
      ) : children}
    </form>
  )
}
