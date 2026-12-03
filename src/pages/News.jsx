import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, Reveal, Stagger, Item } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { SectionTitle, Section, Tag, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { news } from '../data/news.js'

const Meta = ({ n }) => <div className="mb-2 flex items-center gap-2"><span className="rounded-md border border-[#e5d8cf] bg-white px-2 py-0.5 text-[0.7rem]">{n.cat}</span><small className="text-xs opacity-70">August 18, 2026</small></div>

export function News() {
  const [f, a, b, ...rest] = news
  return (
    <>
      <PageHero title={<>Latest news &amp; insights</>} crumb="News" sub="Helpful parenting tips, learning ideas, and inspiring stories for growing families" />
      <Section className="!pt-4">
        <Reveal><div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
          <Link to={`/news/${f.slug}`} className="group"><Photo name="05_program_05" className="h-[420px] rounded-[28px]" /><div className="mt-4"><Meta n={f} /><h3 className="text-3xl transition group-hover:text-berry">{f.title}</h3></div></Link>
          <div className="grid gap-5">{[a, b].map((n) => <Link key={n.slug} to={`/news/${n.slug}`} className="group"><Photo name={n.img} className="h-48 rounded-[24px]" /><div className="mt-3"><Meta n={n} /><h4 className="text-lg transition group-hover:text-berry">{n.title}</h4></div></Link>)}</div>
        </div></Reveal>
      </Section>
      <Section className="!pt-0">
        <SectionTitle tag="Activity" center={false}>Popular news</SectionTitle>
        <Stagger className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((n) => <Item key={n.slug}><Link to={`/news/${n.slug}`} className="group block"><Photo name={n.img} className="mb-3 h-52 rounded-[24px] shadow-soft" /><Meta n={n} /><h4 className="text-lg transition group-hover:text-berry">{n.title}</h4></Link></Item>)}
        </Stagger>
      </Section>
    </>
  )
}

export function NewsDetails() {
  const { slug } = useParams()
  const n = news.find((x) => x.slug === slug)
  if (!n) return <Navigate to="/404" replace />
  const more = news.filter((x) => x.slug !== slug).slice(0, 3)
  return (
    <>
      <PageHero crumb="Article" title={<span className="mx-auto block max-w-3xl text-[0.8em]">{n.title}</span>} tag={n.cat + ' · Aug 18, 2026'} />
      <div className="container-x -mt-8"><Reveal scale={0.95}><Photo name={n.img} alt={n.title} className="h-[min(560px,55vw)] rounded-[34px] shadow-lift" hover={false} /></Reveal></div>
      <Section>
        <div className="mx-auto grid max-w-[900px] gap-8 md:grid-cols-[130px_1fr]">
          <div className="flex items-start gap-2 text-xs md:flex-col"><b className="tracking-wider">SHARE TO</b>
            <div className="flex gap-2">{['facebook', 'instagram', 'youtube'].map((s) => <a key={s} href="#" aria-label={s} className="grid size-8 place-items-center rounded-full bg-sun transition hover:scale-110"><Icon name={s} className="size-4" /></a>)}</div></div>
          <article>
            <Reveal><p className="mb-7 rounded-2xl bg-cream p-7 text-lg shadow-soft">{n.intro}</p></Reveal>
            {n.sections.map((s) => <Reveal key={s.h}><h3 className="mt-7 text-xl">{s.h}</h3><p className="mt-1.5 opacity-85">{s.p}</p></Reveal>)}
          </article>
        </div>
      </Section>
      <Section className="!pt-0"><SectionTitle>Keep reading</SectionTitle>
        <Stagger className="grid gap-5 md:grid-cols-3">{more.map((m) => <Item key={m.slug}><Link to={`/news/${m.slug}`} className="group block"><Photo name={m.img} className="mb-3 h-48 rounded-[24px]" /><Meta n={m} /><h4 className="text-lg group-hover:text-berry">{m.title}</h4></Link></Item>)}</Stagger></Section>
    </>
  )
}
