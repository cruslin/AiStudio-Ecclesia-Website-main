'use client';

import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';

const values = [
  {
    icon: '📖',
    title: 'Word-Centred',
    description: 'The Word of God is our foundation, guide, and final authority in all things.',
  },
  {
    icon: '👑',
    title: 'Kingdom Minded',
    description: 'We build for eternity, not earthly gain. Every activity advances the Kingdom of God.',
  },
  {
    icon: '🤝',
    title: 'Community',
    description: 'We grow together. Iron sharpens iron; we build one another up in faith and love.',
  },
  {
    icon: '🌍',
    title: 'Global Influence',
    description: 'Raising ambassadors who impact every sphere of society with the culture of Heaven.',
  },
];

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 text-white text-center" style={{ background: 'var(--deep)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Who We Are</p>
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>
              About The<br />Ecclesia Embassy
            </h1>
            <div className="w-20 h-px mx-auto mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
            <p className="text-xl md:text-2xl max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              Raising Word-cultured Ambassadors
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leadership Profile */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="w-full lg:w-72 h-80 rounded-sm bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden" style={{ background: 'var(--deep3)' }}>
              <span className="text-8xl">👤</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Leadership</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>
                Brother Victor Oluwadamilare
              </h2>
              <p className="text-xl mb-8" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic', color: 'var(--gold)' }}>
                Lead Brother — The Ecclesia Embassy
              </p>
              <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--gold)' }} />
              <p className="text-gray-600 text-lg leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
                The Ecclesia Embassy is a gospel church committed to nurturing Word-cultured ambassadors who represent the Kingdom of God with excellence, character, and power. We believe that the Church is not just a gathering — it is a living, functioning Ecclesia: the called-out assembly of God, raised to govern, influence, and transform every sphere of society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Our Foundation</p>
            <h2 className="text-4xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Cinzel, serif' }}>Core Values</h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'var(--gold)' }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white rounded-sm border border-gray-100 hover:border-[var(--gold)] transition-colors text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Cinzel, serif' }}>{value.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision / Mandate */}
      <section className="py-24 px-6 text-white text-center" style={{ background: 'var(--deep)' }}>
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>The Vision</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>The Apostolic Mandate</h2>
          <div className="w-16 h-px mx-auto mb-10" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
          <p className="text-xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
            We are committed to equipping believers with deep biblical knowledge and spiritual maturity. The Ecclesia Embassy exists to establish a generation of word-cultured ambassadors — men and women who understand God's Word thoroughly, live it authentically, and represent Christ powerfully in their families, workplaces, and communities.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div className="w-12 h-0.5" style={{ background: 'var(--gold)' }} />
            <h2 className="text-4xl font-bold tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>Our Vision</h2>
            <p className="text-gray-500 text-lg leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
              To see a generation of Word-cultured ambassadors raised across every sphere of society — in families, workplaces, governments, arts, and beyond — reflecting the culture of heaven and advancing the Kingdom of God.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-12 h-0.5" style={{ background: 'var(--gold)' }} />
            <h2 className="text-4xl font-bold tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>Our Mission</h2>
            <p className="text-gray-500 text-lg leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
              To make disciples of all nations, teaching them the Word of God and equipping them to live as authentic ambassadors of the Kingdom — in the Ecclesia, in the house, and in every nation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
