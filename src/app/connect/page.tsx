'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { MapPin, Users, Heart, Coffee, Music, BookOpen, ArrowRight, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const hubs = [
  { name: 'North Hub', location: 'Downtown Area', time: 'Tuesdays | 7:00 PM' },
  { name: 'East Hub', location: 'Lakeside District', time: 'Wednesdays | 6:30 PM' },
  { name: 'South Hub', location: 'Riverside Park', time: 'Thursdays | 7:00 PM' },
  { name: 'West Hub', location: 'Mountain View', time: 'Tuesdays | 7:00 PM' },
];

const squads = [
  { title: 'Worship & Arts', description: 'Singers, musicians, and creative artists.', icon: Music },
  { title: 'Hospitality', description: 'Greeters, ushers, and cafe team.', icon: Coffee },
  { title: 'Ecclesia Kids', description: 'Teaching and caring for our children.', icon: Heart },
  { title: 'Production', description: 'Audio, video, and lighting team.', icon: Zap },
  { title: 'Discipleship', description: 'Small group leaders and mentors.', icon: BookOpen },
  { title: 'Outreach', description: 'Community service and missions.', icon: Globe },
];

export default function Connect() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="bg-black text-white mb-6">Get Connected</Badge>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
              FIND YOUR <br /> <span className="text-primary">PLACE</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              We believe that growth happens in community. Discover the different ways you can connect and serve with the Ecclesia family.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hubs Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Ecclesia Hubs</h2>
              <p className="text-gray-500 text-lg mb-12 leading-relaxed">
                Hubs are the heartbeat of our church. They are small groups that meet in homes and cafes to build relationships, pray, and discuss the Word. No matter where you live, there's a Hub for you.
              </p>
              <div className="space-y-4">
                {hubs.map((hub, i) => (
                  <div key={i} className="p-6 border border-gray-100 rounded-2xl flex items-center justify-between hover:border-black transition-colors group cursor-pointer">
                    <div>
                      <h4 className="font-bold text-lg">{hub.name}</h4>
                      <p className="text-gray-500 text-sm">{hub.location} • {hub.time}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors" />
                  </div>
                ))}
              </div>
              <Link href="/contact">
                <Button size="lg" className="mt-12 rounded-full px-8">Find a Hub Near You</Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img src="https://picsum.photos/seed/hubs_connect/800/800" alt="Hubs" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-8 -left-8 p-8 bg-black text-white rounded-3xl max-w-xs shadow-xl">
                <p className="text-lg font-bold mb-2">"I found my best friends in my Hub. It's where I truly felt at home."</p>
                <p className="text-gray-400 text-sm">— Sarah W.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Squads Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Join a Squad</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Serving is one of the best ways to get connected and make a difference. Find a team that matches your gifts and passions.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {squads.map((squad, i) => (
            <div key={i} className="p-8 bg-white rounded-3xl border border-gray-100 hover:border-black transition-all group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                <squad.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">{squad.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{squad.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link href="/contact">
            <Button size="lg" variant="outline" className="rounded-full px-10 border-black hover:bg-black hover:text-white transition-all">
              Sign Up to Serve
            </Button>
          </Link>
        </div>
      </section>

      {/* New Here Section */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">New Here?</h2>
          <p className="text-gray-400 text-xl mb-12 leading-relaxed">
            We'd love to meet you! Plan your visit today and we'll have someone ready to welcome you, show you around, and help you get settled.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-full px-10 py-7 text-lg w-full sm:w-auto">
                Plan Your Visit
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-10 py-7 text-lg w-full sm:w-auto">
                I'm New
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
