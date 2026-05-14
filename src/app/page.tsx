'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Play, ArrowRight, MapPin, Calendar, Users, Heart, MessageSquare, ExternalLink, LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { collection, query, orderBy, limit, onSnapshot, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const exploreItems = [
  { title: 'New Here?', description: 'We would love to meet you. Let us know you came.', icon: MapPin, href: '/connect' },
  { title: 'Give / Sow', description: 'Your generosity fuels the Kingdom.', icon: Heart, href: '/give' },
  { title: 'Grow with Us', description: 'Deepen your walk. Develop your gifts.', icon: Users, href: '/ministries' },
  { title: 'Resources', description: 'Watch or listen to our latest messages.', icon: Play, href: '/message' },
  { title: 'Events', description: 'Upcoming programs and conferences.', icon: Calendar, href: '/events' },
  { title: 'Find a Hub', description: 'Church in the House near you.', icon: MessageSquare, href: '/connect' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [services, setServices] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [latestMessage, setLatestMessage] = useState<any>(null);

  useEffect(() => {
    const qServices = query(collection(db, 'services'), orderBy('order', 'asc'));
    const unsubServices = onSnapshot(qServices, (snapshot) => {
      setServices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qEvents = query(collection(db, 'events'), orderBy('date', 'desc'), limit(3));
    const unsubEvents = onSnapshot(qEvents, (snapshot) => {
      setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qAnnouncements = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'), limit(6));
    const unsubAnnouncements = onSnapshot(qAnnouncements, (snapshot) => {
      setAnnouncements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qMessage = query(collection(db, 'messages'), where('isLatest', '==', true), limit(1));
    const unsubMessage = onSnapshot(qMessage, (snapshot) => {
      if (!snapshot.empty) {
        setLatestMessage({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() });
      }
    });

    return () => {
      unsubServices();
      unsubEvents();
      unsubAnnouncements();
      unsubMessage();
    };
  }, []);

  const getIcon = (iconName: string): LucideIcon => {
    const Icon = (Icons as any)[iconName];
    return Icon || MessageSquare;
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/church/1920/1080"
            alt="Hero Background"
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block border px-5 py-2 mb-6 text-xs tracking-widest uppercase" style={{ color: 'var(--gold)', borderColor: 'rgba(201,168,76,0.4)', fontFamily: 'Cinzel, serif' }}>
              Apostolic · Prophetic · Kingdom
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>
              Welcome Home
            </h1>
            <div className="w-20 h-px mx-auto mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
            <p className="text-xl md:text-2xl mb-10 font-light max-w-2xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              Word, Kingdom and Worship.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/connect">
                <Button size="lg" className="rounded-sm px-8 py-7 text-sm font-bold tracking-widest uppercase w-full sm:w-auto" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
                  New Here?
                </Button>
              </Link>
              <Link href="/give">
                <Button size="lg" variant="outline" className="rounded-sm px-8 py-7 text-sm font-bold tracking-widest uppercase text-white border-white/30 hover:bg-white/10 w-full sm:w-auto">
                  Give / Sow
                </Button>
              </Link>
              <Link href="/message">
                <Button size="lg" variant="outline" className="rounded-sm px-8 py-7 text-sm font-bold tracking-widest uppercase text-white border-white/30 hover:bg-white/10 w-full sm:w-auto">
                  Latest Message <Play className="ml-2 w-4 h-4 fill-current" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-[0.3em]">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
        </motion.div>
      </section>

      {/* Service Schedule */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>When We Gather</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Cinzel, serif' }}>Service Schedule</h2>
              <p className="text-gray-500 text-lg max-w-xl" style={{ fontFamily: 'Crimson Pro, serif' }}>
                Join us throughout the week for times of worship, prayer, and deep dives into the Word.
              </p>
            </div>
            <Link href="/events">
              <Button variant="ghost" className="group">
                View Calendar <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.length > 0 ? services.map((service, index) => {
              const Icon = getIcon(service.icon);
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full border-none shadow-none bg-gray-50 hover:bg-gray-100 transition-colors group cursor-pointer">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-black" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                      <p className="text-primary font-semibold text-sm mb-4">{service.time}</p>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            }) : (
              <p className="text-gray-400 col-span-full text-center py-12">No services scheduled yet.</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Church in the House */}
      <section id="hubs" className="py-24 px-6 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-black to-transparent z-10"></div>
          <img 
            src="https://picsum.photos/seed/hubs/800/800" 
            alt="Hubs" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Community</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8" style={{ fontFamily: 'Cinzel, serif' }}>Church in the House</h2>
            <p className="text-gray-400 text-xl mb-12 leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
              Extending fellowship beyond the building. Our CITH hubs are gatherings in homes across Lagos, Abuja, Port Harcourt and beyond — connecting believers for prayer, the Word, and kingdom community.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              <Link href="/connect">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors h-full">
                  <h4 className="font-bold text-lg mb-2">Find a Hub</h4>
                  <p className="text-gray-400 text-sm">Locate a community hub near your neighborhood.</p>
                </div>
              </Link>
              <Link href="/connect">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors h-full">
                  <h4 className="font-bold text-lg mb-2">Join the e-Hub</h4>
                  <p className="text-gray-400 text-sm">Connect with us virtually from anywhere in the world.</p>
                </div>
              </Link>
            </div>

            <Link href="/contact">
              <Button size="lg" className="rounded-full px-8 bg-white text-black hover:bg-gray-200">
                Register Your Home as a Hub
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section id="explore" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Quick Access</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Cinzel, serif' }}>Explore the Embassy</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Crimson Pro, serif' }}>
            Discover the different ways you can connect, grow, and serve with us at the Ecclesia Embassy.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {exploreItems.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link href={item.href}>
                <div className="group p-8 rounded-sm border border-gray-200 bg-white hover:border-[var(--gold)] transition-all duration-300 cursor-pointer flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-sm bg-gray-50 flex items-center justify-center mb-6 group-hover:text-white transition-colors" style={{ '--tw-bg-opacity': '1' } as React.CSSProperties}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--gold)')}
                    onMouseLeave={e => (e.currentTarget.style.background = '')}>
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Latest Message */}
      <section id="message" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-sm shadow-2xl">
                <img
                  src={latestMessage?.thumbnail || "https://picsum.photos/seed/message/800/450"}
                  alt="Latest Message"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Link href="/message">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform" style={{ background: 'var(--gold)' }}>
                      <Play className="w-8 h-8 fill-current ml-1" style={{ color: 'var(--deep)' }} />
                    </div>
                  </Link>
                </div>
              </AspectRatio>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full hidden md:flex items-center justify-center font-bold text-center p-4 leading-tight -rotate-12 shadow-xl text-xs tracking-widest uppercase" style={{ background: 'var(--gold)', color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}>
                Latest Message
              </div>
            </div>

            <div className="space-y-8">
              <div className="inline-block border px-4 py-1 text-xs tracking-widest uppercase" style={{ color: 'var(--gold)', borderColor: 'rgba(201,168,76,0.4)', fontFamily: 'Cinzel, serif' }}>Word for Today</div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>{latestMessage?.title || "Walking in Dominion"}</h2>
              <p className="text-gray-600 text-lg leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
                {latestMessage?.description || "A powerful teaching on kingdom authority and what it means to walk in the dominion God has granted every believer."}
              </p>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500 font-medium">
                  <span className="text-black font-bold">1.2k+</span> people watched this week
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/message">
                  <Button size="lg" className="rounded-full px-8">Watch Now</Button>
                </Link>
                <Link href="/message">
                  <Button size="lg" variant="outline" className="rounded-full px-8">Listen to Podcast</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Announcements */}
      <section id="news" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Stay Connected</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Cinzel, serif' }}>News & Announcements</h2>
            <p className="text-gray-500 text-lg" style={{ fontFamily: 'Crimson Pro, serif' }}>Stay updated with the latest happenings in our community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {announcements.length > 0 ? announcements.map((item, i) => (
              <motion.div
                key={item.id || i}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group bg-white border border-gray-100 rounded-sm p-8 hover:border-[var(--gold)] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4 gap-3">
                  <span className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full" style={{ background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', fontFamily: 'Cinzel, serif' }}>
                    {item.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--gold-dark)] transition-colors" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-4" style={{ fontFamily: 'Crimson Pro, serif' }}>
                  {item.body}
                </p>
              </motion.div>
            )) : (
              <div className="col-span-full text-center py-16 bg-gray-50 rounded-sm border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm">No announcements at this time. Check back soon.</p>
              </div>
            )}
          </div>

          <div className="mt-16 text-center">
            <Link href="/events">
              <Button variant="outline" className="rounded-sm px-8 py-6 text-sm font-bold tracking-widest uppercase">
                View All Events <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-white text-center" style={{ background: 'var(--deep2)' }}>
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Your Journey</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>Ready to take the next step?</h2>
          <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
          <p className="text-white/70 text-xl mb-12" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
            Whether you&apos;re new or looking to grow deeper, we have a place for you. Join the Ecclesia family today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/connect">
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
