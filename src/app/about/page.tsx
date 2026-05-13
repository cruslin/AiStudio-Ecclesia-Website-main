'use client';

import { motion } from 'motion/react';
import { Target, Users, History, Heart, Shield, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const values = [
  {
    title: 'Love First',
    description: 'We believe in radical love that transcends boundaries and reflects the heart of the Father.',
    icon: Heart,
  },
  {
    title: 'Excellence',
    description: 'Doing our best with what we have, as unto the Lord in every detail.',
    icon: Zap,
  },
  {
    title: 'Integrity',
    description: 'Living consistently with the Word of God, both in public and in private.',
    icon: Shield,
  },
];

const leaders = [
  {
    name: 'Pastor John Doe',
    role: 'Lead Pastor',
    image: 'https://i.pravatar.cc/300?img=12',
  },
  {
    name: 'Pastor Jane Smith',
    role: 'Executive Pastor',
    image: 'https://i.pravatar.cc/300?img=45',
  },
  {
    name: 'Min. David Wilson',
    role: 'Worship Director',
    image: 'https://i.pravatar.cc/300?img=32',
  },
];

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="bg-white/10 text-white border-white/20 mb-6">Our Story</Badge>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
              WE ARE <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">ECCLESIA</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed">
              Founded on the principles of the early church, we are a community dedicated to authentic worship, spiritual growth, and impactful service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">
              <Target className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-4xl font-bold tracking-tight">Our Vision</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              To see a world transformed by the love and power of God, one life at a time. We envision a community where every individual is empowered to fulfill their divine purpose.
            </p>
          </div>
          <div className="space-y-8">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">
              <Users className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-4xl font-bold tracking-tight">Our Mission</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              To make disciples of all nations, teaching them the Word of God and equipping them to live out their faith in every sphere of influence.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Core Values</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            These are the pillars that support everything we do at Ecclesia.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <div key={i} className="p-10 bg-white rounded-3xl shadow-sm border border-gray-100 hover:border-black transition-colors">
              <value.icon className="w-10 h-10 mb-6" />
              <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-gray-500 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Our Leadership</h2>
              <p className="text-gray-500 text-lg max-w-xl">
                Meet the team dedicated to serving and guiding our community.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {leaders.map((leader, i) => (
              <div key={i} className="group">
                <div className="aspect-square rounded-3xl overflow-hidden mb-6 bg-gray-100">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl font-bold">{leader.name}</h3>
                <p className="text-gray-500">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <Badge className="bg-white/10 text-white border-white/20">Our Journey</Badge>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">How it all started</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Ecclesia began in 2015 as a small prayer meeting in a living room. What started with just 12 people has grown into a vibrant community of thousands, all united by a shared passion for God and people.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Throughout the years, we've seen countless lives changed, families restored, and communities impacted. Our history is a testament to God's faithfulness and the power of a committed group of believers.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/seed/history1/400/600" alt="History" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/seed/history2/400/400" alt="History" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/seed/history3/400/400" alt="History" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/seed/history4/400/600" alt="History" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
