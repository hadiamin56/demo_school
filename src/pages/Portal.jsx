import { useState } from 'react'
import { motion, AnimatePresence, Stagger, Item } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, Section, Tag, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'
import { Field, Input } from '../components/Fields.jsx'

const feats = [['camera', 'bg-sun', 'Daily photo updates', 'See what your child enjoyed today.'], ['calendar', 'bg-sky', 'Attendance & events', 'Never miss a celebration or meeting.'], ['file', 'bg-sage', 'Progress reports', 'Weekly notes and term reports in one place.'], ['mail', 'bg-blush', 'Message teachers', 'Quick, private chats with your child’s teacher.']]
export default function Portal() {
  const [user, setUser] = useState(null)
  return (
    <>
      <PageHero tag="For enrolled families" title="Parent Portal" crumb="Parent Portal" sub="Stay close to your child’s day — wherever you are." />
      <Section className="!pt-2">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatePresence mode="wait">
            {!user ? (
              <motion.form key="login" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} onSubmit={(e) => { e.preventDefault(); setUser(new FormData(e.target).get('email')) }} className="grid gap-4 rounded-[30px] bg-white p-9 shadow-lift">
                <span className="grid size-14 place-items-center rounded-2xl bg-sun"><Icon name="lock" className="size-7" /></span>
                <h2 className="text-3xl">Welcome back</h2><p className="-mt-2 opacity-75">Sign in with the email you registered with us.</p>
                <Field label="Email"><Input name="email" type="email" required placeholder="name@example.com" /></Field>
                <Field label="Password"><Input type="password" required placeholder="••••••••" /></Field>
                <Button arrow className="mt-1 justify-center">Sign in</Button>
                <small className="text-center opacity-60">Demo only — no real sign-in happens on this page.</small>
              </motion.form>
            ) : (
              <motion.div key="in" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[30px] bg-white p-9 shadow-lift">
                <div className="mb-6 flex items-center gap-4"><span className="grid size-14 place-items-center rounded-full bg-peach font-display text-xl">{user[0].toUpperCase()}</span><div><b>Hello, {user.split('@')[0]}!</b><small className="block opacity-65">Aadhya · Tiny Explorers</small></div></div>
                <Stagger className="grid gap-3">{[['Today', 'Aadhya enjoyed sensory play and finger painting.', 'bg-sun'], ['Meals', 'Ate dal, rice and fruit chaat.', 'bg-sage'], ['Next event', 'Parent–Teacher Meet · 14 Feb', 'bg-sky']].map(([t, d, c]) => <Item key={t} className={`rounded-2xl p-4 ${c}`}><b>{t}</b><p className="text-sm opacity-80">{d}</p></Item>)}</Stagger>
                <button onClick={() => setUser(null)} className="mt-5 text-sm underline">Sign out</button>
              </motion.div>
            )}
          </AnimatePresence>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {feats.map(([i, c, t, d]) => <Item key={t} className="rounded-[28px] bg-white p-6 shadow-soft transition hover:-translate-y-1.5 hover:shadow-lift"><span className={`mb-3 grid size-12 place-items-center rounded-2xl ${c}`}><Icon name={i} className="size-6" /></span><h3 className="text-lg">{t}</h3><p className="text-sm opacity-80">{d}</p></Item>)}
          </Stagger>
        </div>
      </Section>
    </>
  )
}
