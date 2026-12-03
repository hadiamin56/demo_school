import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, Reveal, Stagger, Item } from '../components/motion.jsx'
import Icon, { Stars } from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { programs } from '../data/programs.js'
import { gallery } from '../data/misc.js'

export function Programs() {
  return (
    <>
      <PageHero tag="Programs" title={<>Explore our<br />learning programs</>} crumb="Programs" />
      <Section className="!pt-6">
        <Stagger className="grid gap-5 md:grid-cols-2">
          {programs.map((p) => (
            <Item key={p.slug}>
              <Link to={`/programs/${p.slug}`} className={`group grid min-h-[230px] overflow-hidden rounded-[30px] sm:grid-cols-[42%_1fr] ${p.color} transition hover:-translate-y-1.5 hover:shadow-lift`}>
                <Photo name={p.img} alt={p.name} className="h-48 sm:h-auto" />
                <div className="flex flex-col justify-between gap-4 p-6"><div><h3 className="text-2xl">{p.name}</h3><small className="opacity-60">{p.age}</small><p className="mt-2 text-sm opacity-80">{p.short}</p></div><span className="flex w-max items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold">Show details <Icon name="arrow" className="size-3.5 transition group-hover:translate-x-1" /></span></div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </Section>
    </>
  )
}

export function ProgramDetails() {
  const { slug } = useParams()
  const p = programs.find((x) => x.slug === slug)
  if (!p) return <Navigate to="/404" replace />
  const others = programs.filter((x) => x.slug !== slug).slice(0, 3)
  return (
    <>
      <PageHero title={p.name} crumb={p.name} sub={p.short} />
      <div className="container-x -mt-8"><div className="mb-6 flex justify-center"><Button to="/contact" arrow>Schedule a tour</Button></div>
        <Reveal scale={0.95}><Photo name={p.img} alt={p.name} className="h-[min(560px,55vw)] rounded-[34px] shadow-lift" hover={false} /></Reveal></div>
      <Section>
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_340px]">
          <div className="space-y-2">
            <Reveal><p className="text-[1.2rem]">{p.intro}</p></Reveal>
            <Reveal><h3 className="mt-8 text-2xl">What We Do</h3><p className="mt-2 opacity-85">{p.what}</p></Reveal>
            <Reveal><h3 className="mt-8 text-2xl">Why Children Learn</h3><p className="mt-2 opacity-85">{p.why}</p></Reveal>
            <h3 className="pt-8 text-2xl">What They Gain</h3>
            <Stagger className="grid gap-3 pt-2">{p.gain.map(([t, d]) => <Item key={t} className="flex gap-3"><span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-maroon text-white"><Icon name="check" className="size-3.5 stroke-[3.5]" /></span><p><b>{t}:</b> {d}</p></Item>)}</Stagger>
          </div>
          <Reveal x={30} className="lg:sticky lg:top-32">
            <div className="overflow-hidden rounded-3xl bg-maroon text-white"><Photo name="09_contact_building" alt="Campus" className="h-44" /><div className="p-5"><h4 className="font-display text-xl">Bengaluru</h4><p className="mb-4 mt-1 text-sm opacity-80">14 MG Road, Indiranagar, Bengaluru</p><Button to="/contact" variant="light" className="!py-2.5 text-sm">Schedule a tour</Button></div></div>
            <div className={`mt-4 rounded-3xl p-5 ${p.color}`}><small className="font-bold uppercase tracking-wider opacity-60">Suitable for</small><p className="font-display text-xl">{p.age}</p></div>
          </Reveal>
        </div>
      </Section>
      <Section className="!pt-0">
        <div className="-mx-6 overflow-x-auto px-6 pb-4"><div className="flex gap-4">{gallery.slice(0, 6).map((g) => <Photo key={g} name={g} className="h-56 w-72 shrink-0 rounded-3xl" />)}</div></div>
      </Section>
      <Section className="!pt-0">
        <SectionTitle>More programs</SectionTitle>
        <Stagger className="grid gap-5 md:grid-cols-3">{others.map((o) => (
          <Item key={o.slug}><Link to={`/programs/${o.slug}`} className={`group block overflow-hidden rounded-[28px] ${o.color} transition hover:-translate-y-1.5 hover:shadow-lift`}><Photo name={o.img} className="h-48" /><div className="p-5"><h3 className="text-xl">{o.name}</h3><p className="mt-1 text-sm opacity-80">{o.short}</p></div></Link></Item>))}</Stagger>
      </Section>
    </>
  )
}
