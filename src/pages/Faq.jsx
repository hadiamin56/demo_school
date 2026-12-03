import { useState } from 'react'
import { Section } from '../components/ui.jsx'
import Icon from '../components/Icon.jsx'
import { PageHero, Accordion } from '../components/blocks.jsx'
import { Reveal } from '../components/motion.jsx'
import { faqs } from '../data/misc.js'
import { Link } from 'react-router-dom'

export default function Faq() {
  const [q, setQ] = useState('')
  const f = faqs.filter((x) => (x.q + x.a).toLowerCase().includes(q.toLowerCase()))
  const cats = [...new Set(f.map((x) => x.cat))]
  return (
    <>
      <PageHero tag="Help centre" title={<>Frequently asked<br />questions</>} crumb="FAQ" sub="Quick answers for curious parents. Can’t find yours? Just ask us." />
      <Section className="!pt-2"><div className="mx-auto max-w-[820px]">
        <div className="relative mx-auto mb-8 max-w-[360px]"><Icon name="search" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 opacity-60" /><input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search questions…" aria-label="Search questions" className="field !pl-12" /></div>
        {cats.map((c) => <Reveal key={c}><h3 className="mb-3.5 mt-8 text-2xl">{c}</h3><Accordion items={f.filter((x) => x.cat === c)} /></Reveal>)}
        {!f.length && <p className="text-center opacity-70">No matches — try another word or <Link to="/contact" className="underline">contact us</Link>.</p>}
      </div></Section>
    </>
  )
}
