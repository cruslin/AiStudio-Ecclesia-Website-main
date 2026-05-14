'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  collection, addDoc, query, where, orderBy,
  onSnapshot, serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface PrayerRequest {
  id: string;
  name: string;
  request: string;
  answered: boolean;
  createdAt?: any;
}

export default function PrayerPage() {
  const [form, setForm] = useState({ name: '', email: '', request: '', public: false });
  const [status, setStatus] = useState<Status>('idle');
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, 'prayer_requests'),
      where('public', '==', true),
      orderBy('createdAt', 'desc'),
    );
    const unsub = onSnapshot(q, (snap) => {
      setPrayers(snap.docs.map(d => ({ id: d.id, ...d.data() } as PrayerRequest)));
    });
    return () => unsub();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.request) return;
    setStatus('loading');
    try {
      await addDoc(collection(db, 'prayer_requests'), {
        name: form.public ? 'Anonymous' : form.name,
        email: form.email || '',
        request: form.request,
        public: form.public,
        answered: false,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setForm({ name: '', email: '', request: '', public: false });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="pt-40 pb-24 px-6 text-white text-center" style={{ background: 'var(--deep)' }}>
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>
              Intercession
            </p>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>
              Prayer Requests
            </h1>
            <div className="w-16 h-px mx-auto mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
            <p className="text-xl" style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              We stand with you in prayer
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Community Prayers */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Submit Form */}
          <div className="bg-white p-10 rounded-sm border border-gray-100 shadow-sm">
            <p className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>
              Your Request
            </p>

            {status === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-sm text-green-700 text-sm font-medium">
                🙏 Your prayer request has been submitted. We are praying with you!
              </div>
            )}
            {status === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-sm text-red-700 text-sm font-medium">
                Something went wrong. Please try again.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Your Name</label>
                <Input
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Full name"
                  required
                  className="rounded-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Email (optional)</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="your@email.com"
                  className="rounded-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Prayer Request</label>
                <Textarea
                  value={form.request}
                  onChange={e => setForm(p => ({ ...p, request: e.target.value }))}
                  placeholder="Share your prayer need..."
                  required
                  className="rounded-sm min-h-[120px]"
                />
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.public}
                  onChange={e => setForm(p => ({ ...p, public: e.target.checked }))}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-600">
                  Make public (posted anonymously so others can agree in prayer)
                </span>
              </label>
              <Button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-6 rounded-sm text-sm font-bold tracking-widest uppercase"
                style={{ background: 'var(--gold)', color: 'var(--deep)' }}
              >
                {status === 'loading' ? 'Submitting…' : 'Submit Prayer Request'}
              </Button>
            </form>
          </div>

          {/* Community Prayers */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>
              Community Prayers
            </p>
            {prayers.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-sm border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm">No public prayer requests yet. Be the first to share.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {prayers.map(p => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-gray-100 rounded-sm p-6"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-sm" style={{ fontFamily: 'Cinzel, serif' }}>{p.name}</span>
                      <Badge
                        className="text-xs rounded-full"
                        style={
                          p.answered
                            ? { background: 'rgba(39,174,96,0.12)', color: '#27AE60', border: 'none' }
                            : { background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', border: 'none' }
                        }
                      >
                        {p.answered ? '✓ Answered' : '🙏 Praying'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{p.request}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Scripture */}
      <section className="py-20 px-6 text-center" style={{ background: 'var(--deep2)' }}>
        <div className="max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl font-bold leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.85)' }}>
            &ldquo;The prayer of a righteous person is powerful and effective.&rdquo;
          </p>
          <p className="mt-6 text-xs tracking-widest uppercase" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>
            James 5:16
          </p>
        </div>
      </section>
    </div>
  );
}
