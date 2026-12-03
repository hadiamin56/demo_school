import { Reveal, Stagger, Item, Counter } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'

const items = [['shield', 'bg-sky', 'Secure entry', 'Biometric entry, visitor logs and CCTV in all common areas.'], ['users', 'bg-sun', 'Verified staff', 'Police-verified, first-aid trained teachers and support staff.'], ['heart', 'bg-blush', 'Health first', 'Daily health checks, a care room and a doctor on call.'], ['apple', 'bg-sage', 'Allergy aware', 'Nutritionist-planned meals with clear allergy protocols.'], ['bus', 'bg-sky', 'Safe transport', 'GPS-tracked vans with attendants and seat belts.'], ['sun', 'bg-sun', 'Safe play', 'Soft flooring, rounded edges and supervised play at all times.']]
export default function Safety() {
  return (
    <>
      <PageHero tag="Safety & care" title={<>Your child’s safety<br />is our first lesson</>} crumb="Safety & Care" sub="From the front gate to the playground, every detail is designed to keep children safe and cared for." />
      <Section className="!pt-2">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([i, c, t, p]) => <Item key={t} className="group rounded-[28px] bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-lift"><span className={`mb-4 grid size-[52px] place-items-center rounded-[18px] ${c} transition group-hover:rotate-6`}><Icon name={i} className="size-6" /></span><h3 className="mb-1.5 text-xl">{t}</h3><p className="text-sm opacity-80">{p}</p></Item>)}
        </Stagger>
      </Section>
      <Section className="!pt-0">
        <Reveal><div className="grid items-center gap-8 overflow-hidden rounded-[34px] bg-maroon text-white md:grid-cols-2">
          <div className="p-10 md:p-14"><h2 className="text-4xl">Safety by the numbers</h2>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">{[[1, ':6', 'Teacher ratio'], [24, '/7', 'CCTV'], [100, '%', 'Staff verified']].map(([n, s, l]) => <div key={l}><b className="block font-display text-4xl text-peach">{n === 1 ? '1:6' : <Counter to={n} suffix={s} />}</b><small className="opacity-75">{l}</small></div>)}</div>
            <Button to="/contact" variant="light" className="mt-9" arrow>See it for yourself</Button></div>
          <Photo name="07_gallery_09" className="min-h-[320px]" />
        </div></Reveal>
      </Section>
    </>
  )
}
