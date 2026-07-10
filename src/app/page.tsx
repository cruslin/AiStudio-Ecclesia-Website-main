'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Play, ArrowRight, MapPin, Calendar, Users, Heart, MessageSquare, ExternalLink, LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { collection, doc, query, orderBy, limit, onSnapshot, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { SiteConfig, Service, Announcement, Message, ChurchEvent } from '@/lib/collections';

const exploreItems = [
  { title: 'New Here?',   description: 'We would love to meet you. Let us know you came.',    icon: MapPin,        href: '/connect'    },
  { title: 'Give / Sow', description: 'Your generosity fuels the Kingdom.',                   icon: Heart,         href: '/give'       },
  { title: 'Grow with Us', description: 'Deepen your walk. Develop your gifts.',              icon: Users,         href: '/ministries' },
  { title: 'Resources',  description: 'Watch or listen to our latest messages.',               icon: Play,          href: '/message'    },
  { title: 'Events',     description: 'Upcoming programs and conferences.',                    icon: Calendar,      href: '/events'     },
  { title: 'Find a Hub', description: 'Church in the House near you.',                         icon: MessageSquare, href: '/connect'    },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [siteConfig, setSiteConfig] = useState<Partial<SiteConfig>>({});
  const [services, setServices]           = useState<(Service   & { id: string })[]>([]);
  const [announcements, setAnnouncements] = useState<(Announcement & { id: string })[]>([]);
  const [latestMessage, setLatestMessage] = useState<(Message & { id: string }) | null>(null);
  // ChurchEvent state kept for future use / other sections
  const [, setEvents] = useState<(ChurchEvent & { id: string })[]>([]);

  useEffect(() => {
    const unsubConfig = onSnapshot(doc(db, 'site_config', 'main'), (snap) => {
      if (snap.exists()) setSiteConfig(snap.data() as SiteConfig);
    });

    const unsubServices = onSnapshot(
      query(collection(db, 'services'), orderBy('order', 'asc')),
      (snap) => setServices(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Service) }))),
    );

    const unsubEvents = onSnapshot(
      query(collection(db, 'events'), orderBy('date', 'desc'), limit(3)),
      (snap) => setEvents(snap.docs.map((d) => ({ id: d.id, ...(d.data() as ChurchEvent) }))),
    );

    const unsubAnnouncements = onSnapshot(
      query(collection(db, 'announcements'), orderBy('createdAt', 'desc'), limit(6)),
      (snap) => setAnnouncements(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Announcement) }))),
    );

    const unsubMessage = onSnapshot(
      query(collection(db, 'messages'), where('isLatest', '==', true), limit(1)),
      (snap) => {
        if (!snap.empty) setLatestMessage({ id: snap.docs[0].id, ...(snap.docs[0].data() as Message) });
      },
    );

    return () => {
      unsubConfig();
      unsubServices();
      unsubEvents();
      unsubAnnouncements();
      unsubMessage();
    };
  }, []);

  const getIcon = (iconName: string): LucideIcon => {
    const Icon = (Icons as Record<string, unknown>)[iconName] as LucideIcon | undefined;
    return Icon ?? MessageSquare;
  };

  const heroBadge    = siteConfig.heroBadge    ?? 'Apostolic · Prophetic · Kingdom';
  const heroTitle    = siteConfig.heroTitle    ?? 'Welcome Home';
  const heroSubtitle = siteConfig.heroSubtitle ?? 'Word, Kingdom and Worship.';

  const thumbnailSrc = latestMessage?.thumbnail || 'https://picsum.photos/seed/message/800/450';

  return (
    <div className="flex flex-col">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/church/1920/1080"
            alt="Church gathering"
            fill
            priority
            className="object-cover brightness-[0.45]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(201,168,76,0.22),transparent_30%)]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="inline-block border px-6 py-2 mb-6 text-xs tracking-[0.32em] uppercase"
              style={{ color: 'var(--gold)', borderColor: 'rgba(201,168,76,0.45)', fontFamily: 'Cinzel, serif' }}
            >
              {heroBadge}
            </div>
            <h1
              className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 tracking-tight"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {heroTitle}
            </h1>
            <div className="mx-auto mb-8 h-px w-24 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent" />
            <p
              className="text-lg sm:text-xl md:text-2xl mb-12 font-light max-w-2xl mx-auto leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.82)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}
            >
              {heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/connect">
                <Button size="lg" className="rounded-full px-8 py-5 text-sm font-semibold tracking-[0.24em] uppercase w-full sm:w-auto" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
                  New Here?
                </Button>
              </Link>
              <Link href="/give">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-5 text-sm font-semibold tracking-[0.24em] uppercase text-white border-white/30 hover:bg-white/10 w-full sm:w-auto">
                  Give / Sow
                </Button>
              </Link>
              <Link href="/message">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-5 text-sm font-semibold tracking-[0.24em] uppercase text-white border-white/30 hover:bg-white/10 w-full sm:w-auto">
                  Latest Message <Play className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-[0.35em]">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </section>

      {/* ── Service Schedule ──────────────────────────────────────────────── */}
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
                <motion.div key={service.id ?? index} variants={itemVariants}>
                  <Card className="h-full border border-slate-200/80 bg-white shadow-[0_30px_70px_-50px_rgba(15,23,42,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <CardContent className="p-8">
                      <div className="w-14 h-14 rounded-3xl bg-slate-100 flex items-center justify-center mb-6 shadow-sm">
                        <Icon className="w-6 h-6 text-[var(--gold)]" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                      <p className="text-[var(--gold)] font-semibold text-sm mb-4">{service.time}</p>
                      <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            }) : (
              <p className="text-slate-400 col-span-full text-center py-12">No services scheduled yet.</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Church in the House ───────────────────────────────────────────── */}
      <section id="hubs" className="py-24 px-6 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-black to-transparent z-10" />
          <Image
            src="https://picsum.photos/seed/hubs/800/800"
            alt=""
            fill
            className="object-cover"
            sizes="50vw"
            aria-hidden="true"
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

      {/* ── Explore ───────────────────────────────────────────────────────── */}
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
                <div className="group p-8 rounded-[2rem] border border-slate-200 bg-white shadow-sm hover:border-[var(--gold)] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-slate-100 flex items-center justify-center mb-6 text-[var(--gold)] transition-all duration-300 group-hover:bg-[var(--gold)] group-hover:text-white">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Latest Message ────────────────────────────────────────────────── */}
      <section id="message" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div className="relative group">
              <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-sm shadow-2xl">
                <Image
                  src={thumbnailSrc}
                  alt={latestMessage?.title ?? 'Latest message thumbnail'}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Link href="/message">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform" style={{ background: 'var(--gold)' }}>
                      <Play className="w-8 h-8 fill-current ml-1" style={{ color: 'var(--deep)' }} />
                    </div>
                  </Link>
                </div>
              </AspectRatio>
              <div
                className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full hidden md:flex items-center justify-center font-bold text-center p-4 leading-tight -rotate-12 shadow-xl text-xs tracking-widest uppercase"
                style={{ background: 'var(--gold)', color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}
              >
                Latest Message
              </div>
            </div>

            <div className="space-y-8">
              <div
                className="inline-block border px-4 py-1 text-xs tracking-widest uppercase"
                style={{ color: 'var(--gold)', borderColor: 'rgba(201,168,76,0.4)', fontFamily: 'Cinzel, serif' }}
              >
                Word for Today
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>
                {latestMessage?.title ?? 'Walking in Dominion'}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
                {latestMessage?.description ?? 'A powerful teaching on kingdom authority and what it means to walk in the dominion God has granted every believer.'}
              </p>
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

      {/* ── News & Announcements ──────────────────────────────────────────── */}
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
                key={item.id ?? i}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group bg-white border border-gray-100 rounded-sm p-8 hover:border-[var(--gold)] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4 gap-3">
                  <span
                    className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{ background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', fontFamily: 'Cinzel, serif' }}
                  >
                    {item.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--gold-dark)] transition-colors" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-4" style={{ fontFamily: 'Crimson Pro, serif' }}>{item.body}</p>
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

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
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
