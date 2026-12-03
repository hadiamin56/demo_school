import { useState, useEffect, useRef } from 'react'
import { Reveal, Stagger, Item, motion, AnimatePresence } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Tag } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { Field, Input, Chips, Check, FormShell } from '../components/Fields.jsx'
import { CONTACT } from '../data/site.js'
import ApplyForm from './ApplyForm.jsx'

const steps = [['Enquire & tour', 'Fill the enquiry form or call us. Visit the campus, meet teachers and see a typical day.'], ['Meet & observe', 'Your child spends a relaxed trial hour with the class so we can see what they love.'], ['Submit documents', 'Share the required documents and complete the registration form.'], ['Confirm the seat', 'Complete the formalities to reserve the seat and receive your welcome kit.'], ['Settling-in week', 'Short, gentle days help your child (and you) settle in comfortably.']]
const plans = [['Little Learners', '6 – 18 months', 'bg-sun', ['Gentle sensory routines', 'Daily parent updates', 'Half-day or full-day']], ['Tiny Explorers', '18 months – 3 years', 'bg-sage', ['Play-based discovery', 'Language & music circles', 'Nutritious meals included']], ['Bright Beginnings', '3 – 5 years', 'bg-blush', ['School-readiness skills', 'Art, STEM & outdoor play', 'Weekly progress notes']]]
const docs = ['Birth certificate (copy)', 'Aadhaar card of child and parents (copy)', 'Immunisation record', '4 passport-size photographs of the child', 'Address proof', 'Emergency contact details']

export default function Admissions() {
  const [done, setDone] = useState(() => docs.map(() => false))
  const count = done.filter(Boolean).length
  const ready = count === docs.length
  const wasReady = useRef(false)
  const [celebrate, setCelebrate] = useState(false)
  useEffect(() => {
    if (ready && !wasReady.current) { setCelebrate(true); setTimeout(() => setCelebrate(false), 4500) }
    wasReady.current = ready
  }, [ready])
  return (
    <>
      <PageHero tag="Admissions 2026–27" title={<>Begin your child’s<br />learning journey</>} crumb="Admissions" sub="Simple steps, honest answers and a team that walks with you at every stage." />
      <Section className="!pt-2">
        <div className="relative mx-auto grid max-w-[760px] gap-5">
          <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} style={{ originY: 0 }} className="absolute bottom-6 left-[27px] top-6 w-[3px] bg-[repeating-linear-gradient(var(--color-peach)_0_8px,transparent_8px_16px)]" />
          {steps.map(([t, p], i) => (
            <Reveal key={t} x={-30}><div className="grid grid-cols-[56px_1fr] items-start gap-5">
              <span className="relative z-10 grid size-14 place-items-center rounded-full bg-maroon font-display text-xl text-white shadow-[0_0_0_7px_var(--color-cream)]">{i + 1}</span>
              <div className="rounded-3xl bg-white px-6 py-5 shadow-soft transition hover:translate-x-1.5"><h3 className="mb-1 text-xl">{t}</h3><p className="text-[0.95rem] opacity-80">{p}</p></div>
            </div></Reveal>
          ))}
        </div>
      </Section>
      <Section className="!pt-0">
        <SectionTitle tag="Our programs">Find the right fit</SectionTitle>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {plans.map(([n, a, c, pts]) => (
            <Item key={n} className={`relative flex flex-col gap-3 overflow-hidden rounded-[30px] p-8 transition hover:-translate-y-2 hover:shadow-lift ${c}`}>
              <span className="absolute -right-10 -top-10 size-32 rounded-full bg-white/40" />
              <h3 className="text-2xl">{n}</h3><small className="opacity-65">{a}</small>
              <ul className="my-1 grid gap-2 text-[0.93rem]">{pts.map((p) => <li key={p} className="flex items-center gap-2.5"><span className="grid size-[22px] place-items-center rounded-full bg-maroon text-white"><Icon name="check" className="size-3 stroke-[3.5]" /></span>{p}</li>)}</ul>
              <Button href="#enquire" className="mt-2 self-start">Enquire</Button>
            </Item>
          ))}
        </Stagger>
      </Section>
      <Section id="checklist" className="!pt-0 scroll-mt-24">
        <div className="grid gap-4 md:gap-12 md:grid-cols-[1fr_1.5fr]">
          <Reveal className="md:sticky md:top-32 md:self-start"><Tag>Checklist</Tag><h2 className="text-4xl">Documents<br />you’ll need</h2><p className="mt-4 opacity-80">Tick each document once you have it ready. When everything is ticked, the application form unlocks.</p>
            <div className="mt-7 rounded-3xl bg-white p-5 shadow-soft">
              <div className="mb-2 flex items-center justify-between text-sm font-semibold"><span>{ready ? 'All documents ready!' : 'Documents ready'}</span><span>{count} / {docs.length}</span></div>
              <div className="h-3 overflow-hidden rounded-full bg-cream"><motion.div className="h-full rounded-full bg-gradient-to-r from-peach to-berry" animate={{ width: `${(count / docs.length) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>
              <AnimatePresence>{ready && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden"><Button href="#apply" className="mt-4 w-full justify-center" arrow>Apply now</Button></motion.div>}</AnimatePresence>
            </div>
          </Reveal>
          <Stagger className="grid gap-3">{docs.map((d, i) => <Item key={d}><Check checked={done[i]} onChange={(v) => setDone((a) => a.map((x, k) => (k === i ? v : x)))}>{d}</Check></Item>)}</Stagger>
        </div>
      </Section>

      <Section id="apply" className="!pt-0 scroll-mt-24">
        <SectionTitle tag={ready ? 'Unlocked' : 'Step 2'} sub="Share your child’s and your details and we’ll take it from there.">Apply now</SectionTitle>
        <AnimatePresence>{celebrate && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto -mt-6 mb-6 w-max max-w-full rounded-full bg-sage px-6 py-2.5 text-center font-semibold shadow-soft"><span className="inline-flex items-center gap-2"><Icon name="check" className="size-5" />Great — all documents ready. The form is unlocked!</span></motion.p>}</AnimatePresence>
        <ApplyForm ready={ready} docsDone={count} docsTotal={docs.length} />
      </Section>
      <Section id="enquire" className="!pt-0">
        <Reveal><div className="grid gap-10 rounded-[28px] bg-sand2 p-4 sm:p-8 md:grid-cols-[1fr_1.3fr] md:p-10">
          <div><Tag>Enquire now</Tag><h2 className="text-3xl">Reserve a seat or<br />book a tour</h2><p className="mt-3 opacity-85">Share a few details and our admissions team will call you back within one working day.</p>
            <ul className="mt-9 grid gap-3">{[['phone', CONTACT.phone], ['clock', CONTACT.hours]].map(([i, t]) => <li key={t} className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-2xl bg-white shadow-soft"><Icon name={i} /></span>{t}</li>)}</ul></div>
          <FormShell thanks="Our admissions team will call you within one working day.">
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Parent name"><Input required placeholder="Neha Kapoor" /></Field><Field label="Phone"><Input required type="tel" placeholder="+91 98450 12345" /></Field></div>
            <Field label="Email"><Input type="email" placeholder="name@example.com" /></Field>
            <Chips label="Programme" options={['Little Learners', 'Tiny Explorers', 'Bright Beginnings']} />
            <Field label="Preferred start"><select className="field"><option>June 2027</option><option>As soon as possible</option><option>Just exploring</option></select></Field>
            <Button className="self-start" arrow>Submit enquiry</Button>
          </FormShell>
        </div></Reveal>
      </Section>
    </>
  )
}
