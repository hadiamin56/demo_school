import { Reveal, Stagger, Item } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { Field, Input, Chips, FormShell } from '../components/Fields.jsx'
import { CONTACT } from '../data/site.js'

export default function Contact() {
  return (
    <>
      <PageHero tag="Get in touch" title="Contact & Enrollment" crumb="Contact" />
      <div className="container-x -mt-8"><Reveal scale={0.95}><Photo name="09_contact_building" alt="Kindergarten building" className="h-[min(520px,55vw)] rounded-[34px] shadow-lift" hover={false} /></Reveal></div>
      <Section>
        <Reveal><div className="grid gap-10 rounded-[28px] bg-[#f1e9e3] p-8 md:grid-cols-[1fr_1.3fr] md:p-10">
          <div><h2 className="text-3xl">Contact details</h2><p className="mt-3 opacity-85">If you have any questions or need assistance simply fill out the form and our team will get back to you as soon as possible.</p>
            <ul className="mt-12 grid gap-3.5">{[['phone', CONTACT.mobile], ['mail', CONTACT.email], ['pin', CONTACT.address.join(', ') + ' 560038']].map(([i, t]) => <li key={t} className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white shadow-soft"><Icon name={i} /></span>{t}</li>)}</ul></div>
          <FormShell thanks="We’ll get back to you within one working day.">
            <div className="grid gap-4 sm:grid-cols-2"><Field label="First name"><Input required placeholder="Aarav" /></Field><Field label="Last name"><Input required placeholder="Sharma" /></Field></div>
            <Field label="Email"><Input type="email" required placeholder="name@example.com" /></Field>
            <Field label="Phone"><Input type="tel" placeholder="+91 98450 12345" /></Field>
            <Chips label="Child’s age" options={['0–1 yr', '1–2 yrs', '2–3 yrs', '3–5 yrs']} />
            <Field label="Message"><textarea className="field min-h-28" placeholder="Tell us how we can help" /></Field>
            <Button className="self-start" arrow>Send message</Button>
          </FormShell>
        </div></Reveal>
      </Section>
      <Section className="!pt-0"><Reveal><iframe title="Map" loading="lazy" className="h-[340px] w-full rounded-[28px] border-0 shadow-soft" src="https://www.openstreetmap.org/export/embed.html?bbox=77.55%2C12.9%2C77.7%2C13.05&layer=mapnik" /></Reveal></Section>
      <Section className="!pt-0">
        <SectionTitle tag="Contact info">Get in touch</SectionTitle>
        <Stagger className="mx-auto grid max-w-[780px] gap-4 sm:grid-cols-2">
          {[['Teachers room', '+91 98450 66689', 'Have questions about your child’s day? Our friendly teachers are always happy to help.', 'bg-sun'], ['Health and absences', '+91 98450 55528', 'Need to report an absence or discuss your child’s health? We’re here to support you.', 'bg-sky'], ['Opening hours', 'Monday – Saturday\n8:30 AM – 5:30 PM', 'Visit us during school hours or book a tour at a time that works for your family.', 'bg-sage'], ['Main office', CONTACT.email, 'Contact our team for enrollment, program details, or any questions — we’d love to hear from you.', 'bg-blush']].map(([t, v, d, c]) => (
            <Item key={t} className={`flex min-h-44 flex-col justify-between gap-3 rounded-[28px] p-6 text-[0.9rem] transition hover:-translate-y-1.5 hover:shadow-lift ${c}`}><div><b className="text-base">{t}</b><p className="whitespace-pre-line">{v}</p></div><p className="opacity-80">{d}</p></Item>
          ))}
        </Stagger>
      </Section>
    </>
  )
}
