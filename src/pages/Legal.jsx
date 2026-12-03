import { Reveal } from '../components/motion.jsx'
import { Section } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { terms, privacy } from '../data/misc.js'

function Legal({ title, crumb, items }) {
  return (
    <>
      <PageHero tag="Legal" title={title} crumb={crumb} sub="Last updated: December 2026" />
      <Section className="!pt-2">
        <div className="grid items-start gap-14 lg:grid-cols-[260px_1fr]">
          <aside className="rounded-3xl bg-white p-6 shadow-soft lg:sticky lg:top-32"><b className="mb-3 block">On this page</b>
            {items.map(([t], i) => <a key={t} href={`#s${i}`} className="block py-1.5 text-[0.92rem] opacity-75 transition hover:pl-1 hover:opacity-100">{t}</a>)}</aside>
          <article className="max-w-2xl">
            {items.map(([t, ps], i) => (
              <Reveal key={t}><h2 id={`s${i}`} className="mb-2 mt-9 scroll-mt-32 text-2xl first:mt-0">{t}</h2>
                {ps.length > 1 ? <ul className="list-disc space-y-1.5 pl-5 opacity-90">{ps.map((p) => <li key={p}>{p}</li>)}</ul> : <p className="opacity-90">{ps[0]}</p>}</Reveal>
            ))}
          </article>
        </div>
      </Section>
    </>
  )
}
export const Terms = () => <Legal title="Terms & Conditions" crumb="Terms" items={terms} />
export const Privacy = () => <Legal title="Privacy Policy" crumb="Privacy" items={privacy} />
