import { useState } from 'react'
import { motion, AnimatePresence } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, Tag } from '../components/ui.jsx'
import { Field, Input, Chips, Check } from '../components/Fields.jsx'

const ENDPOINT = import.meta.env.VITE_APPLY_ENDPOINT // optional: POST target (Formspree, Google Apps Script, your API…)
const sel = (opts) => opts.map((o) => <option key={o}>{o}</option>)

function Group({ title, n, children }) {
  return (
    <fieldset className="grid gap-4 rounded-3xl bg-white/70 p-4 sm:p-6 disabled:pointer-events-none">
      <legend className="float-left mb-1 flex items-center gap-3 font-display text-xl"><span className="grid size-8 place-items-center rounded-full bg-maroon text-sm text-white">{n}</span>{title}</legend>
      <div className="clear-both grid gap-4">{children}</div>
    </fieldset>
  )
}

export default function ApplyForm({ ready, docsDone, docsTotal }) {
  const [chips, setChips] = useState({ gender: 'Girl', program: 'Tiny Explorers', transport: 'No' })
  const [consent, setConsent] = useState(false)
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)
  const setChip = (k) => (v) => setChips((c) => ({ ...c, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    if (!ready || !consent) return
    setSending(true)
    const data = { ...Object.fromEntries(new FormData(e.target)), ...chips, documentsConfirmed: `${docsDone}/${docsTotal}`, submittedAt: new Date().toISOString() }
    const ref = `KG-2627-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    data.reference = ref
    try {
      const all = JSON.parse(localStorage.getItem('kg-applications') || '[]'); all.push(data); localStorage.setItem('kg-applications', JSON.stringify(all))
      if (ENDPOINT) await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    } catch { /* keep going – the family still gets a reference */ }
    setSending(false); setResult({ ref, data })
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-xl rounded-[30px] bg-white p-10 text-center shadow-lift">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }} className="mx-auto mb-5 grid size-20 place-items-center rounded-full bg-sage"><Icon name="check" className="size-10" /></motion.div>
            <h3 className="text-3xl">Application received!</h3>
            <p className="mt-2 opacity-80">Thank you, {result.data.parentName}. Our admissions team will call you within one working day about {result.data.childName}’s seat.</p>
            <div className="my-6 rounded-2xl bg-sun px-6 py-4"><small className="font-bold uppercase tracking-widest opacity-60">Your reference number</small><p className="font-display text-3xl">{result.ref}</p></div>
            <div className="flex flex-wrap justify-center gap-3"><Button onClick={() => window.print()} variant="ghost">Print / save</Button><Button to="/" arrow>Back to home</Button></div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={false} className="relative rounded-[30px] bg-gradient-to-b from-sand2 to-sand p-3 sm:p-6 md:p-10">
            <fieldset disabled={!ready || sending} className={`grid gap-5 transition duration-500 ${ready ? '' : 'select-none opacity-40 blur-[3px]'}`} aria-hidden={!ready}>
              <Group n="1" title="Child’s details">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Child’s full name"><Input name="childName" required placeholder="Aadhya Sharma" /></Field>
                  <Field label="Date of birth"><Input name="dob" type="date" required max={new Date().toISOString().slice(0, 10)} /></Field>
                </div>
                <Chips label="Gender" options={['Girl', 'Boy', 'Prefer not to say']} value={chips.gender} onChange={setChip('gender')} />
                <Chips label="Programme" options={['Little Learners', 'Tiny Explorers', 'Bright Beginnings']} value={chips.program} onChange={setChip('program')} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Preferred start"><select name="start" className="field">{sel(['June 2027', 'As soon as possible', 'Later this year'])}</select></Field>
                  <Field label="Languages spoken at home"><Input name="languages" placeholder="Kannada, English, Hindi…" /></Field>
                </div>
                <Field label="Allergies or medical needs"><textarea name="medical" className="field min-h-24" placeholder="Anything we should know — or write “None”" /></Field>
              </Group>

              <Group n="2" title="Parent / guardian details">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Parent / guardian name"><Input name="parentName" required placeholder="Neha Kapoor" /></Field>
                  <Field label="Relationship"><select name="relation" className="field">{sel(['Mother', 'Father', 'Guardian'])}</select></Field>
                  <Field label="Phone / WhatsApp"><Input name="phone" type="tel" required placeholder="+91 98450 12345" /></Field>
                  <Field label="Email"><Input name="email" type="email" required placeholder="name@example.com" /></Field>
                  <Field label="Occupation (optional)"><Input name="occupation" placeholder="Software engineer" /></Field>
                  <Field label="Emergency contact (name & phone)"><Input name="emergency" required placeholder="Rahul Kapoor · +91 …" /></Field>
                </div>
                <Field label="Home address"><textarea name="address" required className="field min-h-24" placeholder="House no., street, area, city, PIN" /></Field>
              </Group>

              <Group n="3" title="A little more">
                <Chips label="Need school transport?" options={['No', 'Yes']} value={chips.transport} onChange={setChip('transport')} />
                <Field label="How did you hear about us?"><select name="source" className="field">{sel(['Friend or family', 'Instagram / Facebook', 'Google search', 'Passing by', 'Other'])}</select></Field>
                <Field label="Anything else you’d like to tell us?"><textarea name="notes" className="field min-h-24" placeholder="Your child’s favourite things, worries, goals…" /></Field>
                <Check checked={consent} onChange={setConsent}>I confirm the details are correct and agree to be contacted by Kindergarten about this application.</Check>
              </Group>

              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" arrow disabled={!consent || sending} className="disabled:pointer-events-none disabled:opacity-50">{sending ? 'Sending…' : 'Submit application'}</Button>
                {!consent && ready && <small className="opacity-65">Tick the confirmation to submit.</small>}
              </div>
            </fieldset>

            <AnimatePresence>
              {!ready && (
                <motion.div exit={{ opacity: 0, scale: 1.05 }} className="absolute inset-0 z-10 grid place-items-center rounded-[30px] p-6">
                  <div className="max-w-sm rounded-3xl bg-white p-8 text-center shadow-lift">
                    <motion.span animate={{ rotate: [0, -8, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-sun"><Icon name="lock" className="size-7" /></motion.span>
                    <h3 className="text-2xl">Application form is locked</h3>
                    <p className="mt-2 text-sm opacity-80">Tick all {docsTotal} items in the document checklist above to unlock it. You’re {docsDone} of {docsTotal} there.</p>
                    <Button href="#checklist" variant="ghost" className="mt-5 !py-2.5 text-sm">Go to checklist</Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
