'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Share2, Download, MessageSquare, Clock, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { collection, query, orderBy, limit, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function LatestMessage() {
  const [featuredMessage, setFeaturedMessage] = useState<any>(null);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);

  useEffect(() => {
    const qFeatured = query(collection(db, 'messages'), where('isLatest', '==', true), limit(1));
    const unsubFeatured = onSnapshot(qFeatured, (snap) => {
      if (!snap.empty) setFeaturedMessage({ id: snap.docs[0].id, ...snap.docs[0].data() });
    });

    const qRecent = query(collection(db, 'messages'), orderBy('date', 'desc'), limit(4));
    const unsubRecent = onSnapshot(qRecent, (snap) => {
      setRecentMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => { unsubFeatured(); unsubRecent(); };
  }, []);

  const msg = featuredMessage;
  return (
    <div className="pt-32 pb-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <AspectRatio ratio={16 / 9} className="bg-black rounded-3xl overflow-hidden shadow-2xl mb-8">
                <img
                  src={msg?.thumbnail || "https://picsum.photos/seed/sermon/1200/675"}
                  alt="Sermon Thumbnail"
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  {msg?.videoUrl ? (
                    <a href={msg.videoUrl} target="_blank" rel="noopener noreferrer">
                      <Button size="icon" className="w-20 h-20 rounded-full bg-white text-black hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 fill-current ml-1" />
                      </Button>
                    </a>
                  ) : (
                    <Button size="icon" className="w-20 h-20 rounded-full bg-white text-black hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </Button>
                  )}
                </div>
              </AspectRatio>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge className="text-white" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>Latest Message</Badge>
                {msg?.date && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{msg.date}</span>
                  </div>
                )}
                {msg?.duration && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{msg.duration}</span>
                  </div>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>
                {msg?.title || "Walking in Dominion"}
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center" style={{ background: 'var(--gold)' }}>
                  <span className="font-bold text-lg" style={{ color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}>E</span>
                </div>
                <div>
                  <p className="font-bold">{msg?.speaker || 'Bro. Victor Oluwadamilare'}</p>
                  <p className="text-sm text-gray-500">Lead Brother, The Ecclesia Embassy</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-12">
                {msg?.videoUrl && (
                  <a href={msg.videoUrl} target="_blank" rel="noopener noreferrer">
                    <Button className="rounded-full px-6"><Play className="mr-2 w-4 h-4 fill-current" /> Watch Now</Button>
                  </a>
                )}
                <Button variant="outline" className="rounded-full px-6"><Share2 className="mr-2 w-4 h-4" /> Share Message</Button>
                <Button variant="outline" className="rounded-full px-6"><MessageSquare className="mr-2 w-4 h-4" /> Study Guide</Button>
              </div>

              <Separator className="mb-8" />

              <div className="prose prose-lg max-w-none text-gray-600">
                <h3 className="text-black font-bold text-2xl mb-4" style={{ fontFamily: 'Cinzel, serif' }}>About this Message</h3>
                <p>{msg?.description || "In this powerful teaching, we explore the kingdom authority every believer carries and what it means to walk in the dominion God has granted us."}</p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Cinzel, serif' }}>Recent Messages</h3>
              <div className="space-y-6">
                {recentMessages.length === 0 ? (
                  <p className="text-gray-400 text-sm">No messages yet.</p>
                ) : recentMessages.map((m, i) => (
                  <div key={m.id || i} className="flex gap-4 group cursor-pointer">
                    <div className="w-24 h-16 rounded-sm overflow-hidden shrink-0 bg-gray-100">
                      <img
                        src={m.thumbnail || `https://picsum.photos/seed/msg${i}/200/150`}
                        alt="Thumbnail"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm line-clamp-2 transition-colors" style={{ fontFamily: 'Cinzel, serif' }}>{m.title}</h4>
                      <p className="text-xs text-gray-400 mt-1">{m.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="link" className="mt-6 p-0 h-auto font-bold" style={{ color: 'var(--gold-dark)' }}>
                View All Messages <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="p-8 bg-gray-50 rounded-3xl">
              <h3 className="text-xl font-bold mb-4">Subscribe to Podcast</h3>
              <p className="text-gray-500 text-sm mb-6">Take the word with you wherever you go. Subscribe on your favorite platform.</p>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start rounded-xl py-6 border-gray-200">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Apple_Podcasts_Logo.svg" className="w-6 h-6 mr-3" alt="Apple" /> Apple Podcasts
                </Button>
                <Button variant="outline" className="w-full justify-start rounded-xl py-6 border-gray-200">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" className="w-6 h-6 mr-3" alt="Spotify" /> Spotify
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
