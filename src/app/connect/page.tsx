'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { MapPin, Users, Heart, Music, BookOpen, Zap, Globe, ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const squads = [
  { title: 'Worship & Arts', description: 'Singers, musicians, and creative artists.', icon: Music },
  { title: 'Hospitality', description: 'Greeters, ushers, and welcome team.', icon: Heart },
  { title: 'Ecclesia Kids', description: 'Teaching and caring for our children.', icon: Users },
  { title: 'Production', description: 'Audio, video, and media team.', icon: Zap },
  { title: 'Discipleship', description: 'Small group leaders and mentors.', icon: BookOpen },
  { title: 'Missions & Outreach', description: 'Kingdom spread and community service.', icon: Globe },
];

export default function Connect() {
  const [hubs, setHubs] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'hubs'), orderBy('area', 'asc'));
    const unsub = onSnapshot(q, (snap) => {
      setHubs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 text-white" style={{ background: 'var(--deep)' }}>
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Community</p>
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>
              Church in<br />the House
            </h1>
            <div className="w-20 h-px mx-auto mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
            <p className="text-xl md:text-2xl max-w-3xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              Extending fellowship beyond the building
            </p>
          </motion.div>
        </div>
      </section>

      {/* CITH Hubs */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Find a Hub Near You</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Cinzel, serif' }}>CITH Hubs</h2>
            <div className="w-12 h-0.5 mb-6" style={{ background: 'var(--gold)' }} />
            <p className="text-gray-500 text-lg max-w-2xl" style={{ fontFamily: 'Crimson Pro, serif' }}>
              Hubs are the heartbeat of the Ecclesia Embassy. They are gatherings in homes that meet for the Word, prayer, and kingdom fellowship. Find one near you.
            </p>
          </div>

          <div className="space-y-4 mb-12">
            {hubs.length === 0 ? (
              <div className="text-center py-16 bg-gray-50 rounded-sm border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm">No hubs listed yet. Check back soon or contact us to start one.</p>
              </div>
            ) : hubs.map((hub, i) => (
              <motion.div
                key={hub.id || i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 border border-gray-100 rounded-sm hover:border-[var(--gold)] transition-colors group"
              >
                <div>
                  <h4 className="font-bold text-lg mb-1" style={{ fontFamily: 'Cinzel, serif' }}>{hub.name}</h4>
                  <p className="text-gray-500 text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--gold)' }} />
                    {hub.area}
                  </p>
                  <p className="text-gray-500 text-sm flex items-center gap-2 mt-1">
                    <Users className="w-4 h-4 shrink-0" style={{ color: 'var(--gold)' }} />
                    {hub.leader}{hub.members ? ` · ${hub.members} members` : ''}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-sm mb-1" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>{hub.day}</p>
                  {hub.phone && (
                    <p className="text-gray-400 text-sm flex items-center gap-1 justify-end">
                      <Phone className="w-3 h-3" />
                      {hub.phone}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button className="rounded-sm px-8 font-bold tracking-widest uppercase text-sm" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
                Register Your Home as a Hub
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="rounded-sm px-8 font-bold tracking-widest uppercase text-sm border-gray-300 hover:border-[var(--gold)]">
                Join the e-Hub (Online)
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Squads Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Kingdom Expressions</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Cinzel, serif' }}>Join a Squad</h2>
          <div className="w-12 h-0.5 mx-auto mb-6" style={{ background: 'var(--gold)' }} />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Crimson Pro, serif' }}>
            Serving is one of the best ways to get connected and deploy your kingdom gifts. Find a team that matches your calling.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {squads.map((squad, i) => (
            <div key={i} className="p-8 bg-white rounded-sm border border-gray-100 hover:border-[var(--gold)] transition-all group cursor-pointer">
              <div className="w-14 h-14 rounded-sm flex items-center justify-center mb-6 transition-colors group-hover:text-white" style={{ background: 'rgba(201,168,76,0.1)' }}
                onMouseEnter={e => { (e.currentTarget.style.background = 'var(--gold)'); }}
                onMouseLeave={e => { (e.currentTarget.style.background = 'rgba(201,168,76,0.1)'); }}>
                <squad.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Cinzel, serif' }}>{squad.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{squad.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link href="/contact">
            <Button variant="outline" className="rounded-sm px-10 border-black hover:text-white transition-all font-bold tracking-widest uppercase text-sm" style={{ borderColor: 'var(--deep)' }}
              onMouseEnter={e => { (e.currentTarget.style.background = 'var(--deep)'); }}
              onMouseLeave={e => { (e.currentTarget.style.background = ''); }}>
              Sign Up to Serve <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* New Here CTA */}
      <section className="py-24 px-6 text-white" style={{ background: 'var(--deep2)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>First Timer?</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>Welcome, New Here!</h2>
          <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
          <p className="text-xl mb-12 leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
            We&apos;re glad you&apos;re here. Let us know you came and we&apos;ll have someone ready to walk with you on your journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="rounded-sm px-10 py-7 text-sm font-bold tracking-widest uppercase w-full sm:w-auto" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
                I&apos;m New Here
              </Button>
            </Link>
            <Link href="/ministries">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-sm px-10 py-7 text-sm font-bold tracking-widest uppercase w-full sm:w-auto">
                Grow with Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
