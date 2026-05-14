'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Landmark, ArrowRight, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const givingCategories = [
  { name: 'Tithe', desc: 'Honour the Lord' },
  { name: 'Offering', desc: 'Free will gift' },
  { name: 'Partnership', desc: 'Monthly seed' },
  { name: 'Project', desc: 'Building project' },
  { name: 'Missions', desc: 'Kingdom spread' },
];

const bankAccounts = [
  { bank: 'First Bank Nigeria', account: '2012345678', name: 'The Ecclesia Embassy' },
  { bank: 'GTBank', account: '0123456789', name: 'The Ecclesia Embassy' },
];

export default function Give() {
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="pt-40 pb-24 px-6 text-white text-center" style={{ background: 'var(--deep)' }}>
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Stewardship</p>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>Give / Sow a Seed</h1>
            <div className="w-16 h-px mx-auto mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
            <p className="text-xl" style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              Your generosity fuels the Kingdom
            </p>
          </motion.div>
        </div>
      </section>

      {/* Giving Categories */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Select Category</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-16">
            {givingCategories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCat(cat.name)}
                className="border-2 rounded-sm p-4 text-center transition-all"
                style={{
                  borderColor: selectedCat === cat.name ? 'var(--gold)' : 'var(--lgray, #E8E6F0)',
                  background: selectedCat === cat.name ? 'rgba(201,168,76,0.08)' : 'transparent',
                }}
              >
                <p className="font-bold text-sm mb-1" style={{ fontFamily: 'Cinzel, serif' }}>{cat.name}</p>
                <p className="text-xs text-gray-500">{cat.desc}</p>
              </button>
            ))}
          </div>

          {/* Give Online */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-2 hover:border-[var(--gold)] transition-all duration-300 mb-8">
              <CardContent className="p-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-sm flex items-center justify-center mb-8" style={{ background: 'rgba(201,168,76,0.1)' }}>
                  <span className="text-3xl">💳</span>
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Cinzel, serif' }}>Online Giving</h3>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  Fast and secure giving via Paystack. Select a category above, then click below to proceed.
                </p>
                <Button
                  className="w-full py-6 rounded-sm text-sm font-bold tracking-widest uppercase"
                  style={{ background: 'var(--gold)', color: 'var(--deep)' }}
                >
                  Proceed to Pay (Paystack) <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bank Transfer Details */}
          <div className="rounded-sm border border-gray-200 p-8" style={{ background: '#F5F0E8' }}>
            <p className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Bank Transfer Details</p>
            <div className="space-y-4">
              {bankAccounts.map((b, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{b.bank}</p>
                    <p className="text-xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>{b.account}</p>
                    <p className="text-sm text-gray-500">{b.name}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-sm shrink-0"
                    onClick={() => handleCopy(b.account, `${i}-acct`)}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied === `${i}-acct` ? 'Copied!' : 'Copy'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scripture */}
      <section className="py-24 px-6 text-white" style={{ background: 'var(--deep2)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <Landmark className="w-10 h-10 mx-auto mb-8" style={{ color: 'var(--gold)' }} />
          <blockquote className="text-2xl md:text-3xl font-bold mb-6 leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.9)' }}>
            &ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
          </blockquote>
          <p style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif', fontSize: '13px', letterSpacing: '2px' }}>2 CORINTHIANS 9:7</p>
        </div>
      </section>
    </div>
  );
}
