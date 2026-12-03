import { Stagger, Item, Reveal, Counter } from '../components/motion.jsx'
import { Stars } from '../components/Icon.jsx'
import { Button, Section } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { reviews } from '../data/people.js'

const bg = ['bg-white', 'bg-sun', 'bg-sage', 'bg-blush', 'bg-sky', 'bg-white']
export default function Reviews() {
  return (
    <>
      <PageHero tag="Testimonials" title={<>Loved by families<br />trusted by parents</>} crumb="Parent Reviews" sub="Real words from the parents who trust us with their little ones." />
      <Section className="!pt-2">
        <Reveal className="mx-auto mb-12 flex w-max max-w-full flex-wrap items-center justify-center gap-5 rounded-3xl bg-white px-8 py-5 shadow-soft">
          <b className="font-display text-5xl text-berry"><Counter to={5} />.0</b><div><Stars className="size-5" /><small className="block opacity-70">from 250+ families</small></div>
        </Reveal>
        <Stagger className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {reviews.map((r, i) => (
            <Item key={r.name} className={`mb-5 break-inside-avoid rounded-[28px] p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-lift ${bg[i]}`}>
              <Stars /><p className="my-4 text-[1.02rem]">“{r.text}”</p>
              <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full bg-peach font-display text-lg">{r.name[0]}</span><div><b className="block leading-tight">{r.name}</b><small className="opacity-65">{r.role}</small></div></div>
            </Item>
          ))}
        </Stagger>
        <div className="mt-10 text-center"><Button to="/contact" arrow>Visit and see for yourself</Button></div>
      </Section>
    </>
  )
}
