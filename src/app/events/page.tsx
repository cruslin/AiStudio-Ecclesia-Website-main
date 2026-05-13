'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, ArrowRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Events() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      setEvents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus('loading');
    try {
      await addDoc(collection(db, 'newsletter_subscribers'), {
        email,
        subscribedAt: serverTimestamp(),
      });
      setSubStatus('success');
      setEmail('');
    } catch {
      setSubStatus('error');
    }
  };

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
            <Badge className="bg-white/10 text-white border-white/20 mb-6">Calendar</Badge>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
              UPCOMING <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">EVENTS</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed">
              Join us for our upcoming conferences, worship nights, and community gatherings. There's always something happening at Ecclesia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
            <div className="flex items-center gap-4 overflow-x-auto pb-2 w-full md:w-auto">
              <Button variant="outline" className="rounded-full px-6 bg-black text-white hover:bg-black/90">All Events</Button>
              <Button variant="outline" className="rounded-full px-6">Conferences</Button>
              <Button variant="outline" className="rounded-full px-6">Worship</Button>
              <Button variant="outline" className="rounded-full px-6">Outreach</Button>
            </div>
            <Button variant="ghost" className="flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filter by Date
            </Button>
          </div>

          {loading ? (
            <p className="text-gray-400 text-center py-12">Loading events...</p>
          ) : events.length === 0 ? (
            <p className="text-gray-400 text-center py-12">No upcoming events. Check back soon!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {events.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden border-none shadow-sm bg-gray-50 hover:bg-gray-100 transition-colors group cursor-pointer">
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                      <div className="aspect-[4/3] sm:aspect-auto overflow-hidden">
                        <img
                          src={event.image || `https://picsum.photos/seed/${event.id}/800/600`}
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <CardContent className="p-8 flex flex-col justify-between">
                        <div>
                          <Badge variant="secondary" className="mb-4 text-[10px] uppercase tracking-wider">{event.category}</Badge>
                          <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{event.title}</h3>
                          <div className="space-y-2 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                        </div>
                        <Link href="/contact">
                          <Button variant="link" className="p-0 h-auto mt-6 text-black font-bold group-hover:text-primary">
                            Register Now <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Never miss an event</h2>
          <p className="text-gray-500 text-lg mb-10">Subscribe to our weekly newsletter to stay updated with everything happening at Ecclesia.</p>
          {subStatus === 'success' ? (
            <p className="text-green-600 font-semibold text-lg">You're subscribed! See you at the next event.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-grow px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-black transition-colors"
              />
              <Button type="submit" disabled={subStatus === 'loading'} className="rounded-full px-8 py-4">
                {subStatus === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          )}
          {subStatus === 'error' && (
            <p className="mt-4 text-red-500 text-sm">Something went wrong. Please try again.</p>
          )}
        </div>
      </section>
    </div>
  );
}
