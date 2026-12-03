import { asset } from '../lib/asset.js'
import { useState } from 'react'
import { motion, Stagger, Item } from '../components/motion.jsx'
import { Section } from '../components/ui.jsx'
import { PageHero, Lightbox } from '../components/blocks.jsx'
import { gallery } from '../data/misc.js'

export default function Gallery() {
  const [src, setSrc] = useState(null)
  return (
    <>
      <PageHero tag="Gallery" title="A day at Kindergarten" crumb="Gallery" sub="Little moments, big smiles. Tap any photo to see it larger." />
      <Section className="!pt-2">
        <Stagger className="columns-1 gap-4 sm:columns-2 lg:columns-3" gap={0.06}>
          {gallery.map((g, i) => (
            <Item key={g} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl shadow-soft">
              <motion.img src={asset(`images/${g}.jpg`)} alt={`Kindergarten moment ${i + 1}`} loading="lazy" onClick={() => setSrc(asset(`images/${g}.jpg`))} whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }} className="w-full cursor-zoom-in" />
            </Item>
          ))}
        </Stagger>
      </Section>
      <Lightbox src={src} onClose={() => setSrc(null)} />
    </>
  )
}
