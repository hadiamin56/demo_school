import { useEffect, useRef } from 'react'
import { useTheme } from '../theme/ThemeContext.jsx'

const rand = (a, b) => a + Math.random() * (b - a)
const LEAF = ['#c2552a', '#d9822b', '#e8a33d', '#a8431f', '#cf6a2a', '#b8892b']
const BUBBLE = ['255,255,255', '255,236,160', '170,225,245', '255,190,150']

function spawn(kind, w, h, anywhere = true) {
  const y = anywhere ? rand(-h, h) : -20
  if (kind === 'winter') { const r = rand(2.2, 6); return { x: rand(0, w), y, r, vy: r * 9 + 18, ph: rand(0, 6.28), amp: rand(10, 34), sp: rand(0.4, 1.1), a: rand(0.65, 1) } }
  if (kind === 'autumn') return { x: rand(0, w), y, s: rand(9, 19), vy: rand(38, 90), ph: rand(0, 6.28), amp: rand(24, 60), sp: rand(0.5, 1.2), rot: rand(0, 6.28), vr: rand(-1.4, 1.4), c: LEAF[(Math.random() * LEAF.length) | 0] }
  const r = rand(5, 22)
  return { x: rand(0, w), y: anywhere ? rand(0, h) : h + 30, r, vy: -rand(22, 60), ph: rand(0, 6.28), amp: rand(8, 24), sp: rand(0.5, 1.2), c: BUBBLE[(Math.random() * BUBBLE.length) | 0] }
}

function drawLeaf(ctx, p) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot)
  ctx.fillStyle = p.c; ctx.globalAlpha = 0.92
  ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.quadraticCurveTo(p.s * 0.95, -p.s * 0.15, 0, p.s); ctx.quadraticCurveTo(-p.s * 0.95, -p.s * 0.15, 0, -p.s); ctx.fill()
  ctx.strokeStyle = 'rgba(80,30,10,.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(0, p.s * 1.15); ctx.stroke()
  ctx.restore()
}

export default function SeasonFX() {
  const { theme } = useTheme()
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv || theme === 'classic') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = cv.getContext('2d')
    let w = 0, h = 0, raf = 0, last = performance.now(), parts = []
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth; h = innerHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = theme === 'winter' ? Math.min(170, Math.max(60, w / 9)) : theme === 'autumn' ? Math.min(38, Math.max(16, w / 42)) : Math.min(36, Math.max(14, w / 45))
      parts = Array.from({ length: Math.round(n) }, () => spawn(theme, w, h))
    }
    resize(); addEventListener('resize', resize)

    const frame = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.y += p.vy * dt
        p.ph += p.sp * dt
        const sway = Math.sin(p.ph) * p.amp * dt * 1.6
        p.x += sway
        if (theme === 'winter') {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283)
          ctx.shadowColor = 'rgba(70,120,190,.55)'; ctx.shadowBlur = p.r * 1.6
          ctx.fillStyle = `rgba(255,255,255,${p.a})`; ctx.fill(); ctx.shadowBlur = 0
          if (p.y > h + 10) parts[i] = spawn(theme, w, h, false)
        } else if (theme === 'autumn') {
          p.rot += p.vr * dt; drawLeaf(ctx, p)
          if (p.y > h + 30) parts[i] = spawn(theme, w, h, false)
        } else {
          const g = ctx.createRadialGradient(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.1, p.x, p.y, p.r)
          g.addColorStop(0, `rgba(${p.c},.55)`); g.addColorStop(1, `rgba(${p.c},.08)`)
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = g; ctx.fill()
          ctx.strokeStyle = `rgba(${p.c},.7)`; ctx.lineWidth = 1.2; ctx.stroke()
          ctx.beginPath(); ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.2, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill()
          if (p.y < -40) parts[i] = spawn(theme, w, h, false)
        }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    const vis = () => { if (document.hidden) cancelAnimationFrame(raf); else { last = performance.now(); raf = requestAnimationFrame(frame) } }
    document.addEventListener('visibilitychange', vis)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); document.removeEventListener('visibilitychange', vis); ctx.clearRect(0, 0, w, h) }
  }, [theme])

  return (
    <>
      {theme === 'summer' && (
        <div aria-hidden="true" className="pointer-events-none fixed -right-24 -top-24 z-[1] size-[420px] animate-pulse rounded-full bg-[radial-gradient(circle,rgba(255,214,102,.75),rgba(255,190,80,.25)_45%,transparent_70%)]" />
      )}
      {theme === 'winter' && <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-white/60 to-transparent" />}
      {theme === 'autumn' && <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#e6a363]/25 to-transparent" />}
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55]" style={{ width: '100%', height: '100%' }} />
    </>
  )
}
