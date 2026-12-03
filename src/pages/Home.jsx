import { asset } from '../lib/asset.js'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, Reveal, Stagger, Item, Counter } from '../components/motion.jsx'
import Icon, { Stars } from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Tag, Photo } from '../components/ui.jsx'
import { Marquee, Accordion } from '../components/blocks.jsx'
import { stats } from '../data/site.js'
import { programs } from '../data/programs.js'
import { reviews } from '../data/people.js'
import { dailyPlan, faqs } from '../data/misc.js'

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 90])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const [playing, setPlaying] = useState(true)
  const v = useRef(null)
  const words = ['Where', 'little', 'minds']
  return (
    <section ref={ref} className="relative isolate overflow-hidden pb-24 pt-14">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,color-mix(in_srgb,var(--color-sun)_75%,transparent),transparent_38%),radial-gradient(circle_at_95%_25%,color-mix(in_srgb,var(--color-sky)_75%,transparent),transparent_40%),radial-gradient(circle_at_60%_100%,color-mix(in_srgb,var(--color-blush)_70%,transparent),transparent_40%)]" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}><Tag>Play-based early learning · Bengaluru</Tag></motion.div>
          <h1 className="mb-6 text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.02]" aria-label="Where little minds bloom">
            {words.map((w, i) => (
              <motion.span key={w} className="mr-[0.25em] inline-block" initial={{ opacity: 0, y: 40, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            ))}
            <motion.em initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, type: 'spring', stiffness: 200 }} className="relative inline-block not-italic text-berry">
              bloom<span className="squiggle absolute inset-x-0 -bottom-2 h-3 [background-size:100%_100%]" />
            </motion.em>
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mb-8 max-w-[520px] text-xl opacity-90">A warm, joyful place for children aged 6 months to 5 years to play, explore and grow, guided by teachers who treat every child like their own.</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="flex flex-wrap gap-3.5">
            <Button to="/contact" arrow className="w-full justify-center sm:w-auto">Schedule a tour</Button><Button to="/programs" variant="ghost" className="w-full justify-center sm:w-auto">Explore programs</Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-9 flex items-center gap-4">
            <div className="flex">{['03_portrait_of_a_child', '07_gallery_01', '07_gallery_05', '07_gallery_11'].map((n, i) => <img key={n} src={asset(`images/${n}.jpg`)} alt="" className={`size-11 rounded-full border-[3px] border-cream object-cover ${i ? '-ml-3' : ''}`} />)}</div>
            <div><Stars /><small className="block opacity-75">Loved by 250+ families</small></div>
          </motion.div>
        </div>
        <motion.div style={{ y }} className="relative mx-auto w-full max-w-[480px] justify-self-center">
          <motion.span className="absolute -left-16 -top-8 -z-10 size-64 rounded-full bg-sun" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 7, repeat: Infinity }} />
          <motion.span className="absolute -bottom-6 -right-12 -z-10 size-48 rounded-full bg-blush" animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 6, repeat: Infinity, delay: 1 }} />
          <motion.div initial={{ opacity: 0, scale: 0.9, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[36px] border-8 border-white bg-black shadow-[0_34px_70px_rgb(79_37_48/0.22)]">
            <video ref={v} autoPlay muted loop playsInline preload="auto" poster={asset('images/hero-poster.jpg')} aria-label="Children learning and playing at Kindergarten" className="absolute inset-0 size-full object-cover"><source src={asset('videos/hero.mp4')} type="video/mp4" /></video>
            <button aria-label={playing ? 'Pause video' : 'Play video'} onClick={() => { playing ? v.current.pause() : v.current.play(); setPlaying(!playing) }} className="absolute bottom-4 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-white/85 transition hover:scale-110"><Icon name={playing ? 'pause' : 'play'} className="size-4" /></button>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -left-6 top-24 hidden sm:block">
            <div className="flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lift"><span className="grid size-10 place-items-center rounded-xl bg-sky"><Icon name="shield" /></span><div><b className="block font-display leading-tight">Safe & secure</b><small className="opacity-65">CCTV · trained staff</small></div></div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -right-4 bottom-28 hidden sm:block">
            <div className="flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lift [animation-delay:-3s]"><span className="grid size-10 place-items-center rounded-xl bg-blush"><Icon name="heart" /></span><div><b className="block font-display leading-tight">1:6 ratio</b><small className="opacity-65">Personal attention</small></div></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Programs() {
  return (
    <Section className="!pt-10">
      <SectionTitle center={false} className="!mb-8">Every day brings a<br />new adventure</SectionTitle>
      <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 sm:pb-6 [scrollbar-width:none] md:[scrollbar-width:thin]">
        <Stagger className="grid auto-cols-[84%] grid-flow-col grid-rows-2 gap-3 sm:auto-cols-[60%] md:flex md:gap-5" gap={0.06}>
          {programs.slice(0, 5).map((p) => (
            <Item key={p.slug} className="md:shrink-0">
              <Link to={`/programs/${p.slug}`} className={`group grid h-full min-h-[132px] grid-cols-[34%_1fr] overflow-hidden rounded-[22px] md:min-h-[220px] md:w-[min(86vw,430px)] md:grid-cols-[42%_1fr] md:rounded-[30px] ${p.color} transition hover:-translate-y-1.5 hover:shadow-lift`}>
                <Photo name={p.img} />
                <div className="flex flex-col justify-between gap-2 p-3.5 md:gap-3 md:p-6"><div><h3 className="text-lg md:text-2xl">{p.name}</h3><p className="mt-1 line-clamp-2 text-[0.8rem] opacity-80 md:mt-2 md:text-sm">{p.short}</p></div><span className="w-max rounded-full bg-white px-3 py-1.5 text-xs font-semibold md:px-4 md:py-2 md:text-sm">Show details</span></div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}

function Day() {
  const [i, setI] = useState(0)
  const d = dailyPlan[i]
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[340px_1fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-[clamp(2rem,4vw,3rem)]">Explore a day<br />at Kindergarten</h2>
          <ul className="mt-7 grid gap-2">
            {dailyPlan.map((s, k) => (
              <li key={s.title}><button onClick={() => setI(k)} className={`relative w-full rounded-2xl px-4 py-3 text-left font-medium transition ${i === k ? 'text-white' : 'opacity-70 hover:opacity-100'}`}>
                {i === k && <motion.span layoutId="daypill" className="absolute inset-0 -z-0 rounded-2xl bg-maroon" />}<span className="relative">{s.title}</span></button></li>
            ))}
          </ul>
        </Reveal>
        <div className="relative min-h-[300px]">
          <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} className={`rounded-[34px] p-10 ${d.color}`}>
            <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold tracking-wider">{d.time}</span>
            <h3 className="mb-3 mt-4 text-3xl">{d.title}</h3><p className="max-w-xl opacity-85">{d.text}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">{d.points.map((p) => <li key={p} className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-maroon text-white"><Icon name="check" className="size-3 stroke-[3.5]" /></span>{p}</li>)}</ul>
          </motion.div>
          <Link to="/daily-plan" className="mt-5 inline-flex items-center gap-2 font-semibold hover:underline">See the full daily plan <Icon name="arrow" className="size-4" /></Link>
        </div>
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal className="container-x pb-10 pt-2 text-center">
        <p className="mx-auto max-w-3xl font-display text-[1.3rem] font-normal leading-snug md:text-[1.6rem]">Where every child is encouraged to learn, play, and grow in a joyful environment. We inspire curiosity, build confidence and create meaningful experiences every day.</p>
      </Reveal>
      <div className="my-12"><Marquee words={['Play', 'Learn', 'Explore', 'Create', 'Grow', 'Smile', 'Imagine', 'Discover']} /></div>

      <Section className="!py-10">
        <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <Item key={s.label} className="rounded-[26px] bg-white py-7 text-center shadow-soft">
              <b className="block font-display text-[clamp(2.2rem,5vw,3.4rem)] font-medium leading-none text-berry"><Counter to={s.n} suffix={s.s} /></b>
              <span className="text-[0.95rem] opacity-75">{s.label}</span>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Section className="!py-10">
        <Reveal>
          <div className="relative grid overflow-hidden rounded-[34px] bg-sun shadow-[0_20px_50px_#f1c97a55] md:grid-cols-2">
            <span className="absolute -bottom-10 -right-10 size-40 rounded-full bg-white/40" />
            <Photo name="03_portrait_of_a_child" alt="Smiling girl on a rug" className="min-h-[380px] md:rounded-r-[220px]" />
            <div className="relative p-10 md:p-14">
              <Tag>About us</Tag><h2 className="mb-5 text-4xl">Care that feels like home</h2>
              <ul className="grid gap-3">{['Safe & nurturing environment', 'Healthy meals & snacks', 'Play-based learning every day'].map((t, i) => (
                <motion.li key={t} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12 }} className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-full bg-maroon text-white"><Icon name="check" className="size-3.5 stroke-[3.5]" /></span>{t}</motion.li>))}</ul>
              <Button to="/about" className="mt-8" arrow>Our story</Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <Programs />

      <section className="bg-sand py-24">
        <div className="container-x">
          <SectionTitle tag="Testimonials">Loved by families<br />trusted by parents</SectionTitle>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <Item key={r.name} className="rounded-[28px] border border-[#f0e6df] bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-lift">
                <Stars /><p className="mb-5 mt-3 text-[0.95rem]">{r.text}</p>
                <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-peach font-display">{r.name[0]}</span><div><b className="block leading-tight">{r.name}</b><small className="opacity-65">{r.role}</small></div></div>
              </Item>
            ))}
          </Stagger>
          <div className="mt-10 text-center"><Button to="/reviews" variant="ghost" arrow>Read more reviews</Button></div>
        </div>
      </section>

      <Day />

      <Section className="!pt-0">
        <SectionTitle>Simple steps to enroll</SectionTitle>
        <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {[['Schedule a tour', 'bg-sun', 'calendar'], ['Get to know our teachers', 'bg-sage', 'users'], ['Complete enrollment', 'bg-blush', 'file'], ['Welcome to Kindergarten', 'bg-sky', 'heart']].map(([t, c, ic], i) => (
            <Item key={t} className={`relative flex min-h-[150px] flex-col justify-between gap-6 overflow-hidden rounded-[24px] p-4 md:min-h-[200px] md:rounded-[28px] md:p-6 ${c} transition hover:-translate-y-1.5 hover:shadow-lift`}>
              <span className="absolute -right-8 -top-8 size-28 rounded-full bg-white/40" />
              <div className="flex items-center justify-between"><b className="font-display text-sm opacity-60">0{i + 1}</b><Icon name={ic} className="size-6" /></div><p className="font-display text-xl">{t}</p>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <div className="grid overflow-hidden rounded-[34px] bg-sky md:grid-cols-2">
            <div className="p-10 md:p-14"><h2 className="text-4xl">Now enrolling for<br />2026-2027!</h2><p className="mb-7 mt-4 opacity-85">Limited spots are open for our 2026–2027 school year. Reserve your child’s place today.</p><Button to="/admissions" arrow>Start admission</Button></div>
            <Photo name="05_program_07" alt="Teacher and boy building" className="min-h-[300px]" />
          </div>
        </Reveal>
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-4 md:gap-12 md:grid-cols-[1fr_1.5fr]">
          <SectionTitle tag="FAQ" center={false}>Frequently<br />asked questions</SectionTitle>
          <Accordion items={faqs.slice(3, 7)} />
        </div>
      </Section>
    </>
  )
}
