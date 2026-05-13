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
  { title: 'New Here?', description: 'We would love to meet you.', icon: MapPin },
  { title: 'Give / Sow', description: 'Support our mission and vision.', icon: Heart },
  { title: 'Grow with Us', description: 'Join our discipleship classes.', icon: Users },
  { title: 'Latest Message', description: 'Watch or listen to our sermons.', icon: Play },
  { title: 'Events', description: 'See what is happening at Ecclesia.', icon: Calendar },
  { title: 'Join a Squad', description: 'Find your place to serve.', icon: Users },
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

    const qMessage = query(collection(db, 'messages'), where('isLatest', '==', true), limit(1));
    const unsubMessage = onSnapshot(qMessage, (snapshot) => {
      if (!snapshot.empty) {
        setLatestMessage({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() });
      }
    });

    return () => {
      unsubServices();
      unsubEvents();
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
            <Badge variant="outline" className="text-white border-white/30 mb-6 px-4 py-1 text-sm backdrop-blur-sm">
              The Ecclesia Embassy
            </Badge>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              WELCOME <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">HOME</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
              A community where faith meets purpose. Join us as we journey together in the light of His word.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/events">
                <Button size="lg" className="rounded-full px-8 py-7 text-lg w-full sm:w-auto">
                  Join Our Service
                </Button>
              </Link>
              <Link href="/message">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-7 text-lg text-white border-white/30 hover:bg-white/10 w-full sm:w-auto">
                  Watch Online <Play className="ml-2 w-5 h-5 fill-current" />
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
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Service Schedule</h2>
              <p className="text-gray-500 text-lg max-w-xl">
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
            <Badge className="bg-white/10 text-white border-white/20 mb-6">Community</Badge>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">Church in the House</h2>
            <p className="text-gray-400 text-xl mb-12 leading-relaxed">
              Ecclesia is more than a building. It's a family. Our Hubs are small groups that meet in homes across the city to share life, pray, and grow together.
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
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Explore</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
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
              <div className="group p-8 rounded-3xl border border-gray-100 bg-white hover:border-black transition-all duration-300 cursor-pointer flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Latest Message */}
      <section id="message" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={latestMessage?.thumbnail || "https://picsum.photos/seed/message/800/450"} 
                  alt="Latest Message" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Link href="/message">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-black fill-current ml-1" />
                    </div>
                  </Link>
                </div>
              </AspectRatio>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-full hidden md:flex items-center justify-center text-white font-bold text-center p-4 leading-tight -rotate-12 shadow-xl">
                LATEST MESSAGE
              </div>
            </div>

            <div className="space-y-8">
              <Badge className="bg-primary/10 text-primary border-primary/20">Featured Sermon</Badge>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{latestMessage?.title || "The Power of a Renewed Mind"}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {latestMessage?.description || "In this transformative message, we explore how aligning our thoughts with God's truth can change the trajectory of our lives."}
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
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">News & Announcements</h2>
            <p className="text-gray-500 text-lg">Stay updated with the latest happenings in our community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.length > 0 ? events.map((news, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">{news.category}</Badge>
                    <span className="text-xs text-gray-400 font-medium">{news.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{news.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2">
                    {news.description || "Join us for an incredible time of growth and connection. We have so much in store for you..."}
                  </p>
                </div>
              </div>
            )) : (
              <p className="text-gray-400 col-span-full text-center py-12">No recent news or events.</p>
            )}
          </div>
          
          <div className="mt-16 text-center">
            <Button variant="outline" className="rounded-full px-8 py-6">
              View All News <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Ready to take the next step?</h2>
          <p className="text-white/80 text-xl mb-12">
            Whether you're new or looking to dive deeper, we have a place for you. Join the Ecclesia family today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100 rounded-full px-10 py-7 text-lg w-full sm:w-auto">
                Plan Your Visit
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-10 py-7 text-lg w-full sm:w-auto">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
