'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Radio, Calendar, Bell, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function LivestreamPage() {
  const [config, setConfig] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const channelId = 'UCrvZyTocoH926b_wv81bpzA';
  const streamUrl = `https://www.youtube.com/embed/live_stream?channel=${channelId}&autoplay=1&rel=0`;
  const channelUrl = `https://www.youtube.com/channel/${channelId}`;

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'site_config', 'main'), (d) => {
      if (d.exists()) setConfig(d.data());
    });
    return () => unsub();
  }, []);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="pt-40 pb-16 px-6 text-white text-center" style={{ background: 'var(--deep)' }}>
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 border px-5 py-2 mb-6 text-xs tracking-widest uppercase" style={{ color: 'var(--gold)', borderColor: 'rgba(201,168,76,0.4)', fontFamily: 'Cinzel, serif' }}>
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Live Now
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>
              {config?.livestreamTitle || 'Watch Live'}
            </h1>
            <div className="w-16 h-px mx-auto mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
            <p className="text-xl" style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              Join us wherever you are. The Word is going forth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stream Embed */}
      <section className="bg-black py-0">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe
                src={streamUrl}
                title="The Ecclesia Embassy — Live Stream"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Actions + Info */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>The Ecclesia Embassy</p>
              <h2 className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>Live Sunday Worship Service</h2>
              <p className="text-gray-500 text-sm mt-1">Sundays · 8:00 AM WAT</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Button
                onClick={handleShare}
                variant="outline"
                className="rounded-sm text-xs font-bold tracking-widest uppercase border-gray-300 gap-2"
              >
                <Share2 className="w-4 h-4" />
                {copied ? 'Copied!' : 'Share Stream'}
              </Button>
              <a href={channelUrl} target="_blank" rel="noopener noreferrer">
                <Button className="rounded-sm text-xs font-bold tracking-widest uppercase gap-2" style={{ background: '#FF0000', color: '#fff' }}>
                  <Radio className="w-4 h-4" />
                  Subscribe on YouTube
                </Button>
              </a>
            </div>
          </div>

          {/* Service times */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { day: 'Sunday',   time: '8:00 AM WAT',  label: 'Sunday Worship' },
              { day: 'Tuesday',  time: '6:30 PM WAT',  label: 'Word & Prayer' },
              { day: 'Thursday', time: 'Via CITH Hubs', label: 'Church in the House' },
            ].map((s, i) => (
              <div key={i} className="p-6 border border-gray-100 rounded-sm hover:border-[var(--gold)] transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 shrink-0" style={{ color: 'var(--gold)' }} />
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{s.day}</span>
                </div>
                <p className="font-bold text-lg mb-0.5" style={{ fontFamily: 'Cinzel, serif' }}>{s.label}</p>
                <p className="text-sm" style={{ color: 'var(--gold-dark)' }}>{s.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reminder banner */}
      <section className="py-16 px-6 text-center" style={{ background: 'var(--deep2)' }}>
        <div className="max-w-2xl mx-auto">
          <Bell className="w-8 h-8 mx-auto mb-4" style={{ color: 'var(--gold)' }} />
          <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Cinzel, serif' }}>Never Miss a Service</h3>
          <p className="mb-6" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
            Subscribe on YouTube and turn on notifications to get reminded every time we go live.
          </p>
          <a href={channelUrl} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="rounded-sm px-10 font-bold tracking-widest uppercase text-sm" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
              Subscribe on YouTube
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
