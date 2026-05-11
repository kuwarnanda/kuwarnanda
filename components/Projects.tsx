'use client'

import { motion } from 'framer-motion'
import InteractiveBentoGallery from '@/components/ui/interactive-bento-gallery'

// Bento layout (4-col md grid):
//   Row 1–3: [Actuator ×2][Water ×2]
//   Row 3–5: [Lamp ×1][UAV ×2][EWB ×1]
// This fills the 4-col grid without gaps.
const PROJECT_ITEMS = [
  {
    id: 1,
    type: 'image',
    title: 'Human Joint Motion Actuator',
    desc: 'High-force hybrid actuator targeting 15–40 N·m torque. FEA-driven composite housing redesign achieved 35% load capacity increase and 42% mass reduction.',
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-2 md:row-span-3 sm:col-span-1 sm:row-span-2 col-span-1 row-span-2',
  },
  {
    id: 2,
    type: 'image',
    title: 'Lake Simcoe Water Filtration',
    desc: 'Three-stage portable system delivering potable water to Georgina Island. 88% turbidity reduction (50→6 NTU) for under $150 CAD vs $200+ commercial alternatives.',
    url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-2 md:row-span-2 sm:col-span-2 sm:row-span-2 col-span-1 row-span-2',
  },
  {
    id: 3,
    type: 'image',
    title: 'Wellness Therapy Lamp',
    desc: 'Programmable SAD lamp with 30/45/60-min modes and Python microcontroller integration. Custom PETG diffuser achieved ~2% lux deviation — near-perfect uniformity.',
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2 col-span-1 row-span-2',
  },
  {
    id: 4,
    type: 'image',
    title: 'Western Aero Design — UAV',
    desc: '2025 SAE Aero Design West competition. 25+ FEA simulations, iterative SolidWorks CAD, foam-core fabrication. 12% lift-to-drag improvement, 8% mass reduction.',
    url: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-2 md:row-span-3 sm:col-span-2 sm:row-span-2 col-span-1 row-span-2',
  },
  {
    id: 5,
    type: 'image',
    title: 'EWB Case Competition — 1st Place',
    desc: 'DFMEA on Trojan Technologies\' UV water disinfection system. 5-prompt AI validation methodology expanded failure modes from 11 to 21 entries. Placed 1st.',
    url: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-1 md:row-span-2 sm:col-span-3 sm:row-span-2 col-span-1 row-span-2',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="bg-dark-bg py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>
      </div>

      <InteractiveBentoGallery
        mediaItems={PROJECT_ITEMS}
        title=""
        description="Click any project to explore · Drag cards to rearrange"
      />
    </section>
  )
}
