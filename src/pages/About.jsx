import { asset } from '../lib/asset.js'
import { Link } from 'react-router-dom'
import { motion, Reveal, Stagger, Item, useScroll, useTransform } from '../components/motion.jsx'
import Icon from '../components/Icon.jsx'
import { Button, SectionTitle, Section, Tag, Photo } from '../components/ui.jsx'
import { PageHero, Accordion } from '../components/blocks.jsx'
import { teachers } from '../data/people.js'
import { faqs } from '../data/misc.js'

export default function About() {
  const { scrollYProgress } = useScroll()
  const scale = useTransform(scrollYProgress, [0, 0.25], [1, 1.12])
  return (
    <>
      <PageHero title={<>A Place to Learn<br />Play &amp; Grow</>} crumb="About" sub="A happy place where little minds learn, explore, and grow every day." />
      <div className="container-x -mt-10"><Reveal scale={0.95}><div className="relative h-[min(520px,60vw)] overflow-hidden rounded-[34px] shadow-lift"><motion.img style={{ scale }} src={asset('images/02_about_hero.jpg')} alt="Teacher reading to children" className="size-full object-cover" /></div></Reveal></div>

      <Section>
        <div className="grid gap-3 md:gap-10 md:grid-cols-[200px_1fr]">
          <Tag className="justify-self-start self-start">Our mission</Tag>
          <Reveal className="space-y-5 font-display text-xl font-normal leading-snug md:text-2xl">
            <p>Our mission is to create a warm, welcoming place where every child feels safe, valued, and excited to learn. Through play, creativity, and meaningful everyday experiences.</p>
            <p className="opacity-80">We help children build confidence, develop new skills, and discover the joy of learning at their own pace. We believe every little step matters.</p>
          </Reveal>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionTitle>We create for every age group</SectionTitle>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {[['Little Learners', '6 – 18 months', 'A gentle start filled with cuddles, sensory play, and caring routines.', 'bg-sun'], ['Tiny Explorers', '18 months – 3 years', 'As children grow more curious and independent, we help them through play.', 'bg-sage'], ['Bright Beginnings', '3 – 5 years', 'Fun, meaningful activities help children build early skills and get ready for school.', 'bg-blush']].map(([t, a, d, c]) => (
            <Item key={t} className={`relative flex min-h-[190px] flex-col justify-between gap-6 overflow-hidden rounded-[28px] p-6 md:min-h-[250px] md:p-7 ${c} transition hover:-translate-y-1.5 hover:shadow-lift`}>
              <span className="absolute -right-8 -top-8 size-28 rounded-full bg-white/40" />
              <div><h3 className="text-2xl">{t}</h3><small className="opacity-65">({a})</small></div><p>{d}</p>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Section className="!pt-0">
        <Reveal><div className="relative rounded-[34px] bg-gradient-to-br from-sky to-[#e8eef8] px-8 py-16 text-center">
          <span className="absolute left-8 top-0 font-display text-[7rem] leading-none text-white/70">“</span>
          <p className="mx-auto max-w-3xl font-display text-[clamp(1.4rem,3vw,1.9rem)] font-normal leading-snug">Reading Time has become one of my child’s favorite parts of the day. They come home eager to share the stories and new words they’ve discovered.</p>
          <p className="mt-5 text-sm font-semibold">Rahul Nair</p></div></Reveal>
      </Section>

      <Section className="!pt-0">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <SectionTitle center={false} className="!mb-6">Why Parents Feel Good Choosing Us</SectionTitle>
            <Stagger className="grid gap-3">
              {[['A Place They Feel at Home', 'We create a warm, caring space where every child feels safe, happy, and welcome.', 'home'], ['Learning Through Play', 'Fun activities help children learn naturally while exploring and having fun.', 'palette'], ['Caring Teachers', 'Our caring team gives every child the attention, encouragement, and support they need.', 'heart']].map(([t, d, ic]) => (
                <Item key={t} className="flex gap-4 rounded-3xl bg-white p-5 shadow-soft transition hover:translate-x-1.5"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun"><Icon name={ic} className="size-6" /></span><div><b>{t}</b><p className="text-sm opacity-80">{d}</p></div></Item>
              ))}
            </Stagger>
            <Button to="/contact" className="mt-7" arrow>Schedule a tour</Button>
          </div>
          <Reveal x={40}><Photo name="04_teacher_and_child" alt="Teacher high-fiving a child" className="h-[560px] rounded-t-[220px] rounded-b-[30px]" /></Reveal>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionTitle tag="Meet the team">Meet our caring staff</SectionTitle>
        <Stagger className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {teachers.map((t) => (
            <Item key={t.slug}><Link to={`/teachers/${t.slug}`} className="group block rounded-[28px] bg-white p-2.5 pb-5 shadow-soft transition hover:-translate-y-2 hover:shadow-lift">
              <Photo name={t.img} alt={t.name} className="mb-3 h-44 md:h-64 rounded-t-[200px] rounded-b-[20px]" /><p className="px-2 font-semibold">{t.name}</p><small className="px-2 opacity-70">{t.role}</small></Link></Item>
          ))}
        </Stagger>
      </Section>

      <Section className="!pt-0"><div className="grid gap-4 md:gap-12 md:grid-cols-[1fr_1.5fr]"><SectionTitle tag="FAQ" center={false}>Frequently<br />asked questions</SectionTitle><Accordion items={faqs.slice(0, 4)} /></div></Section>
    </>
  )
}
