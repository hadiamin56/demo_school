import { Reveal, Stagger, Item } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, Section, Tag } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { Field, Input, FileInput, FormShell } from '../components/Fields.jsx'
import { roles } from '../data/misc.js'
import { CONTACT } from '../data/site.js'

export default function Careers() {
  return (
    <>
      <PageHero tag="Join us" title={<>Build a career that<br />makes a difference</>} crumb="Careers" sub="Be part of a kind, creative team that helps children grow." />
      <Section className="!pt-2">
        <Stagger className="mx-auto grid max-w-[900px] gap-4">
          {roles.map(([t, ty, p]) => (
            <Item key={t} className="grid items-center gap-x-6 gap-y-2 rounded-[28px] bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift sm:grid-cols-[1fr_auto]">
              <div><h3 className="text-xl">{t}</h3><div className="mt-2 flex gap-2">{[ty, 'Indiranagar, Bengaluru'].map((x) => <span key={x} className="rounded-full bg-cream px-3 py-1 text-xs font-semibold">{x}</span>)}</div></div>
              <Button href="#apply" variant="ghost" className="justify-self-start sm:justify-self-end">Apply</Button>
              <p className="text-[0.92rem] opacity-80">{p}</p>
            </Item>
          ))}
        </Stagger>
      </Section>
      <Section id="apply" className="!pt-0">
        <Reveal><div className="grid gap-10 rounded-[28px] bg-sand2 p-4 sm:p-8 md:grid-cols-[1fr_1.3fr] md:p-10">
          <div><Tag>Apply</Tag><h2 className="text-3xl">Tell us about you</h2><p className="mt-3 opacity-85">Send your details and CV. We’ll be in touch if there’s a good match.</p><p className="mt-9 flex items-center gap-3"><span className="grid size-10 place-items-center rounded-2xl bg-white shadow-soft"><Icon name="mail" /></span>{CONTACT.careers}</p></div>
          <FormShell thanks="We have received your application and will be in touch soon.">
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Full name"><Input required placeholder="Your name" /></Field><Field label="Phone"><Input required type="tel" placeholder="+91 98450 12345" /></Field></div>
            <Field label="Email"><Input required type="email" placeholder="name@example.com" /></Field>
            <Field label="Role"><select className="field">{roles.map(([t]) => <option key={t}>{t}</option>)}</select></Field>
            <FileInput />
            <Field label="Why Kindergarten?"><textarea className="field min-h-28" placeholder="A few lines about you" /></Field>
            <Button className="self-start" arrow>Submit application</Button>
          </FormShell>
        </div></Reveal>
      </Section>
    </>
  )
}
