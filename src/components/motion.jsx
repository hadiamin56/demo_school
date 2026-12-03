import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const ease = [0.22, 1, 0.36, 1]

/** Fade + rise when scrolled into view */
export function Reveal({ children, delay = 0, y = 32, x = 0, className = '', as = 'div', once = true, scale = 1 }) {
  const Comp = motion[as]
  return (
    <Comp className={className} initial={{ opacity: 0, y, x, scale: scale === 1 ? 1 : 0.94 }} whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once, margin: '0px 0px -30px 0px' }} transition={{ duration: 0.5, delay: Math.min(delay, 0.2), ease }}>
      {children}
    </Comp>
  )
}

/** Container that staggers children when scrolled into view */
export function Stagger({ children, className = '', gap = 0.09, delay = 0 }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -30px 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}>
      {children}
    </motion.div>
  )
}
export function Item({ children, className = '', as = 'div', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp className={className} variants={{ hidden: { opacity: 0, y: 34, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } } }} {...rest}>
      {children}
    </Comp>
  )
}

/** Count up when visible */
export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

export { motion }
export { AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
