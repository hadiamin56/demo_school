import { Stagger, Item, Reveal } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Section, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { facilities } from '../data/misc.js'

export default function Facilities() {
  return (
    <>
      <PageHero tag="Our campus" title={<>A space designed<br />around children</>} crumb="Facilities" sub="Every corner is built to feel safe, spark curiosity and invite play." />
      <Section className="!pt-4">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map(([i, c, t, p]) => (
            <Item key={t} className="group flex flex-col gap-3.5 rounded-[28px] bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-lift">
              <span className={`grid size-[52px] place-items-center rounded-[18px] ${c} transition group-hover:rotate-6 group-hover:scale-110`}><Icon name={i} className="size-6" /></span>
              <h3 className="text-xl">{t}</h3><p className="text-sm opacity-80">{p}</p>
            </Item>
          ))}
        </Stagger>
      </Section>
      <Section className="!pt-0">
        <Stagger className="grid auto-rows-[210px] gap-4 md:grid-cols-[1.2fr_1fr_1fr]">
          <Item className="md:row-span-2"><Photo name="09_contact_building" alt="Campus" className="size-full rounded-3xl" /></Item>
          {['07_gallery_03', '07_gallery_05', '07_gallery_09', '07_gallery_07'].map((g) => <Item key={g}><Photo name={g} className="size-full rounded-3xl" /></Item>)}
        </Stagger>
      </Section>
    </>
  )
}
