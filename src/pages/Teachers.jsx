import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, Reveal, Stagger, Item } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { teachers } from '../data/people.js'

export function Teachers() {
  return (
    <>
      <PageHero tag="Our team" title={<>Meet the people who<br />make every day special</>} crumb="Teachers" sub="Qualified, kind and endlessly patient — our teachers are the heart of Kindergarten." />
      <Section className="!pt-4">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((t) => (
            <Item key={t.slug}><Link to={`/teachers/${t.slug}`} className="group block rounded-[34px] bg-white p-3 pb-6 text-center shadow-soft transition hover:-translate-y-2 hover:shadow-lift">
              <Photo name={t.img} alt={t.name} className="mb-4 h-80 rounded-t-[200px] rounded-b-[24px]" /><h3 className="text-xl">{t.name}</h3><small className="mb-2 block opacity-70">{t.role}</small><p className="px-3 text-sm opacity-80">{t.short}</p></Link></Item>
          ))}
        </Stagger>
      </Section>
      <Section className="!pt-0"><Stagger className="grid gap-5 md:grid-cols-3">
        {[['book', 'bg-sun', 'Trained & certified', 'Every teacher holds an early childhood education credential and completes yearly training.'], ['shield', 'bg-sky', 'Background verified', 'All staff are police-verified and trained in first aid and child safety.'], ['heart', 'bg-blush', 'Low child ratio', 'A 1:6 teacher-to-child ratio so every child is seen, heard and supported.']].map(([i, c, t, p]) => (
          <Item key={t} className="rounded-[28px] bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-lift"><span className={`mb-4 grid size-12 place-items-center rounded-2xl ${c}`}><Icon name={i} className="size-6" /></span><h3 className="mb-2 text-xl">{t}</h3><p className="text-sm opacity-80">{p}</p></Item>))}</Stagger></Section>
    </>
  )
}

export function TeacherDetails() {
  const { slug } = useParams()
  const t = teachers.find((x) => x.slug === slug)
  if (!t) return <Navigate to="/404" replace />
  return (
    <>
      <PageHero title={t.name} crumb={t.name} sub={t.role} />
      <Section className="!pt-4">
        <div className="grid items-start gap-14 md:grid-cols-2">
          <Reveal x={-30}><div className="rounded-t-[240px] rounded-b-3xl bg-[#f1e9e3] p-3.5"><Photo name={t.img} alt={t.name} className="h-[480px] rounded-t-[230px] rounded-b-2xl" /></div>
            <div className="mt-4 flex items-center gap-3 text-sm">Follow on {['facebook', 'instagram', 'youtube'].map((s) => <a key={s} href="#" aria-label={s} className="grid size-8 place-items-center rounded-full bg-sun transition hover:scale-110"><Icon name={s} className="size-4" /></a>)}</div></Reveal>
          <Reveal x={30}>
            <h3 className="text-xl">About</h3><p className="mb-6 mt-2 opacity-85">{t.about}</p>
            <h3 className="text-xl">Teaching Philosophy</h3><p className="mb-6 mt-2 opacity-85">{t.philosophy}</p>
            <h3 className="text-xl">Areas of Expertise</h3>
            <div className="mb-6 mt-3 flex flex-wrap gap-2">{t.expertise.map((e) => <span key={e} className={`rounded-full px-4 py-1.5 text-sm font-medium ${t.color}`}>{e}</span>)}</div>
            <h3 className="text-xl">A Message from {t.name.split(' ')[0]}</h3><p className="mt-2 rounded-2xl bg-white p-5 italic opacity-90 shadow-soft">“{t.message}”</p>
          </Reveal>
        </div>
      </Section>
      <Section className="!pt-0"><SectionTitle>Our staff</SectionTitle>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{teachers.map((o) => <Item key={o.slug}><Link to={`/teachers/${o.slug}`} className="block rounded-[28px] bg-white p-2.5 pb-5 shadow-soft transition hover:-translate-y-2 hover:shadow-lift"><Photo name={o.img} className="mb-3 h-64 rounded-t-[200px] rounded-b-[20px]" /><p className="px-2 font-semibold">{o.name}</p><small className="px-2 opacity-70">{o.role}</small></Link></Item>)}</Stagger></Section>
    </>
  )
}
