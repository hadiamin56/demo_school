import { Reveal, Stagger, Item, motion } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Tag } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { Field, Input, Chips, Check, FormShell } from '../components/Fields.jsx'
import { CONTACT } from '../data/site.js'

const steps = [['Enquire & tour', 'Fill the enquiry form or call us. Visit the campus, meet teachers and see a typical day.'], ['Meet & observe', 'Your child spends a relaxed trial hour with the class so we can see what they love.'], ['Submit documents', 'Share the required documents and complete the registration form.'], ['Confirm the seat', 'Pay the registration fee to reserve the seat and receive your welcome kit.'], ['Settling-in week', 'Short, gentle days help your child (and you) settle in comfortably.']]
const plans = [['Little Learners', '6 – 18 months', '₹ 9,500', 'bg-sun', ['Gentle sensory routines', 'Daily parent updates', 'Half-day or full-day']], ['Tiny Explorers', '18 months – 3 years', '₹ 8,500', 'bg-sage', ['Play-based discovery', 'Language & music circles', 'Nutritious meals included']], ['Bright Beginnings', '3 – 5 years', '₹ 8,000', 'bg-blush', ['School-readiness skills', 'Art, STEM & outdoor play', 'Weekly progress notes']]]
const docs = ['Birth certificate (copy)', 'Aadhaar card of child and parents (copy)', 'Immunisation record', '4 passport-size photographs of the child', 'Address proof', 'Emergency contact details']

export default function Admissions() {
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
        <SectionTitle tag="Programs & fees">Find the right fit</SectionTitle>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {plans.map(([n, a, amt, c, pts]) => (
            <Item key={n} className={`relative flex flex-col gap-3 overflow-hidden rounded-[30px] p-8 transition hover:-translate-y-2 hover:shadow-lift ${c}`}>
              <span className="absolute -right-10 -top-10 size-32 rounded-full bg-white/40" />
              <h3 className="text-2xl">{n}</h3><small className="opacity-65">{a}</small>
              <div className="font-display text-[2.6rem] leading-none">{amt}<small className="font-sans text-base opacity-70"> / month</small></div>
              <ul className="my-1 grid gap-2 text-[0.93rem]">{pts.map((p) => <li key={p} className="flex items-center gap-2.5"><span className="grid size-[22px] place-items-center rounded-full bg-maroon text-white"><Icon name="check" className="size-3 stroke-[3.5]" /></span>{p}</li>)}</ul>
              <Button href="#enquire" className="mt-2 self-start">Enquire</Button>
            </Item>
          ))}
        </Stagger>
        <p className="mt-5 text-center text-sm opacity-65">Sample fees for illustration — please confirm current fees with the admissions desk.</p>
      </Section>
      <Section className="!pt-0">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr]">
          <Reveal><Tag>Checklist</Tag><h2 className="text-4xl">Documents<br />you’ll need</h2><p className="mt-4 opacity-80">Tick them off as you gather them to make registration quick and smooth.</p></Reveal>
          <Stagger className="grid gap-3">{docs.map((d) => <Item key={d}><Check>{d}</Check></Item>)}</Stagger>
        </div>
      </Section>
      <Section id="enquire" className="!pt-0">
        <Reveal><div className="grid gap-10 rounded-[28px] bg-[#f1e9e3] p-8 md:grid-cols-[1fr_1.3fr] md:p-10">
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
