'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Users, Heart, Music, BookOpen, Zap, Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const ministries = [
  {
    title: 'Worship & Arts',
    description: 'Leading the congregation in authentic worship through music, dance, and creative expressions.',
    icon: Music,
    image: 'https://picsum.photos/seed/worship_min/800/600',
  },
  {
    title: 'Ecclesia Kids',
    description: 'Nurturing the next generation in a fun, safe, and spiritually enriching environment.',
    icon: Heart,
    image: 'https://picsum.photos/seed/kids_min/800/600',
  },
  {
    title: 'Youth & Young Adults',
    description: 'Empowering young people to live out their faith and discover their divine purpose.',
    icon: Zap,
    image: 'https://picsum.photos/seed/youth_min/800/600',
  },
  {
    title: 'Discipleship',
    description: 'Providing tools and communities for deep spiritual growth and biblical understanding.',
    icon: BookOpen,
    image: 'https://picsum.photos/seed/bible_min/800/600',
  },
  {
    title: 'Missions & Outreach',
    description: 'Taking the love of Christ beyond our walls to our city and the nations.',
    icon: Globe,
    image: 'https://picsum.photos/seed/missions_min/800/600',
  },
  {
    title: 'Hospitality',
    description: 'Creating a warm and welcoming environment for everyone who walks through our doors.',
    icon: Users,
    image: 'https://picsum.photos/seed/welcome_min/800/600',
  },
];

export default function Ministries() {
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
            <Badge className="bg-black text-white mb-6">Our Ministries</Badge>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
              SERVE & <br /> <span className="text-primary">GROW</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              There's a place for everyone at Ecclesia. Discover our diverse ministries and find where you can use your gifts to serve God and others.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ministries Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {ministries.map((ministry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-8 relative">
                <img 
                  src={ministry.image} 
                  alt={ministry.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                <div className="absolute bottom-6 left-6 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                  <ministry.icon className="w-6 h-6 text-black" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{ministry.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-6">
                {ministry.description}
              </p>
              <Link href="/contact">
                <Button variant="link" className="p-0 h-auto text-black font-bold group-hover:text-primary">
                  Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Join a Team CTA */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Ready to join a team?</h2>
          <p className="text-gray-400 text-xl mb-12 leading-relaxed">
            We believe that everyone has a unique gift to offer. Whether you're a musician, a teacher, or just love to help, there's a place for you on one of our teams.
          </p>
          <Link href="/connect">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-full px-10 py-7 text-lg">
              Sign Up to Serve
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
