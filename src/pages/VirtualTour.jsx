import { asset } from '../lib/asset.js'
import { useRef, useState } from 'react'
import { motion, Reveal, Stagger, Item } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, Section, Photo } from '../components/ui.jsx'
import { PageHero } from '../components/blocks.jsx'

const stops = [['Welcome area', '09_contact_building', 'Where every morning begins with a warm hello.'], ['Classroom', '01_home_hero', 'Bright, calm spaces designed around play.'], ['Story corner', '02_about_hero', 'A cosy nook for songs, stories and quiet time.'], ['Art studio', '05_program_03', 'Paints, clay and endless creativity.'], ['Garden', '07_gallery_03', 'Fresh air, sand and nature every day.']]
export default function VirtualTour() {
  const v = useRef(null)
  const [on, setOn] = useState(false)
  const [i, setI] = useState(0)
  return (
    <>
      <PageHero tag="Take a look inside" title={<>Visit us from<br />your sofa</>} crumb="Virtual Tour" sub="Watch a short film and step through each space before you visit." />
      <Section className="!pt-2">
        <Reveal scale={0.95}>
          <div className="relative mx-auto aspect-video max-w-[1000px] overflow-hidden rounded-[34px] bg-black shadow-lift">
            <video ref={v} controls={on} playsInline poster={asset('images/hero-poster.jpg')} className="size-full object-cover"><source src={asset('videos/hero.mp4')} type="video/mp4" /></video>
            {!on && <button aria-label="Play tour video" onClick={() => { setOn(true); setTimeout(() => v.current.play(), 50) }} className="absolute inset-0 grid place-items-center bg-maroon/30 transition hover:bg-maroon/20">
              <motion.span animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 2, repeat: Infinity }} className="grid size-24 place-items-center rounded-full bg-white text-maroon shadow-lift"><Icon name="play" className="ml-1 size-9" /></motion.span></button>}
          </div>
        </Reveal>
      </Section>
      <Section className="!pt-0">
        <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[30px] shadow-lift">
            <motion.img key={i} src={asset(`images/${stops[i][1]}.jpg`)} alt={stops[i][0]} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-dark/90 to-transparent p-7 text-white"><h3 className="text-2xl">{stops[i][0]}</h3><p className="opacity-90">{stops[i][2]}</p></div>
          </div>
          <div className="grid gap-3">
            {stops.map(([t], k) => (
              <button key={t} onClick={() => setI(k)} className={`relative flex items-center gap-4 rounded-2xl p-4 text-left transition ${i === k ? 'text-white' : 'bg-white shadow-soft hover:-translate-y-0.5'}`}>
                {i === k && <motion.span layoutId="stop" className="absolute inset-0 rounded-2xl bg-maroon" />}
                <span className={`relative grid size-9 place-items-center rounded-full font-display ${i === k ? 'bg-peach text-maroon' : 'bg-sun'}`}>{k + 1}</span><b className="relative">{t}</b>
              </button>
            ))}
            <Button to="/contact" className="mt-3 justify-center" arrow>Book an in-person tour</Button>
          </div>
        </div>
      </Section>
    </>
  )
}
