import { asset } from '../lib/asset.js'
import { Link } from 'react-router-dom'
import { motion } from './motion.jsx'
import Icon from './Icon.jsx'
import { Reveal } from './motion.jsx'

const variants = {
  primary: 'bg-maroon text-white shadow-[0_6px_0_#2a0f16] hover:shadow-[0_3px_0_#2a0f16]',
  light: 'bg-white text-maroon shadow-[0_6px_0_#e0d3cb] hover:shadow-[0_3px_0_#e0d3cb]',
  ghost: 'bg-transparent text-maroon ring-2 ring-inset ring-maroon hover:bg-maroon hover:text-white',
  ghostw: 'bg-transparent text-white ring-2 ring-inset ring-white/50 hover:bg-white/15',
}
export function Button({ to, href, variant = 'primary', arrow, children, className = '', ...rest }) {
  const cls = `group inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-all duration-200 hover:translate-y-[3px] active:translate-y-[6px] ${variants[variant]} ${className}`
  const inner = <>{children}{arrow && <Icon name="arrow" className="size-[1.1em] transition-transform group-hover:translate-x-1" />}</>
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}
export function Tag({ children, className = '' }) {
  return (
    <span className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[#eadfd7] bg-white py-1 pl-3 pr-4 text-[0.68rem] font-semibold uppercase tracking-[0.12em] shadow-[0_2px_0_#eadfd7] ${className}`}>
      <span className="size-1.5 rounded-full bg-peach" />{children}
    </span>
  )
}
export function SectionTitle({ tag, children, sub, center = true, className = '' }) {
  return (
    <Reveal className={`mb-9 md:mb-12 ${center ? 'text-center' : ''} ${className}`}>
      {tag && <Tag>{tag}</Tag>}
      <h2 className="text-[clamp(2rem,4.2vw,3rem)]">{children}</h2>
      {center && <div className="squiggle mx-auto mt-4 h-2.5 w-[90px]" />}
      {sub && <p className="mx-auto mt-4 max-w-xl opacity-80">{sub}</p>}
    </Reveal>
  )
}
export const Section = ({ children, className = '', id }) => <section id={id} className={`py-14 md:py-24 ${className}`}><div className="container-x">{children}</div></section>

export function Photo({ name, alt = '', className = '', hover = true, ...rest }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.img src={asset(`images/${name}.jpg`)} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" whileHover={hover ? { scale: 1.07 } : undefined} transition={{ duration: 0.6 }} {...rest} />
    </div>
  )
}
