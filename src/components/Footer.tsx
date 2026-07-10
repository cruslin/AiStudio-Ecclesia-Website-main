'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { doc, onSnapshot } from 'firebase/firestore';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { db } from '@/lib/firebase';
import type { SiteConfig } from '@/lib/collections';

export default function Footer() {
  const [config, setConfig] = useState<Partial<SiteConfig>>({});
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'site_config', 'main'), (snap) => {
      if (snap.exists()) {
        const data = snap.data() as SiteConfig;
        setConfig(data);
        setIsLive(Boolean(data.livestreamUrl));
      }
    });
    return () => unsub();
  }, []);

  const address = config.footerAddress || 'Abuja, Nigeria';
  const email   = config.footerEmail   || 'hello@theecclesiaembassy.org';
  const phone   = config.footerPhone   || '+234 XXX XXX XXXX';

  return (
    <footer className="text-white pt-20 pb-10 px-6 bg-[radial-gradient(circle_at_top,_rgba(201,168,76,0.14),transparent_25%),linear-gradient(180deg,#14101f_0%,#0e0b1e_100%)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl" style={{ background: 'var(--gold)' }}>
              <span className="font-black text-xl" style={{ color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}>E</span>
            </div>
            <span className="font-semibold text-sm tracking-[0.38em] uppercase" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>
              The Ecclesia Embassy
            </span>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
            Word, Kingdom and Worship.<br />Raising Word-cultured Ambassadors.
          </p>
          <div className="flex gap-4">
            {config.youtubeUrl ? (
              <a href={config.youtubeUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/90 text-white/70" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            ) : null}
            {config.instagramUrl ? (
              <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/90 text-white/70" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            ) : null}
            {config.facebookUrl ? (
              <a href={config.facebookUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/90 text-white/70" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            ) : null}
            {/* Fallback icons when config hasn't loaded yet */}
            {!config.youtubeUrl && !config.instagramUrl && !config.facebookUrl && (
              <>
                <span className="text-white/30"><Youtube className="w-5 h-5" /></span>
                <span className="text-white/30"><Instagram className="w-5 h-5" /></span>
                <span className="text-white/30"><Facebook className="w-5 h-5" /></span>
              </>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-6 text-sm tracking-[0.3em] uppercase" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>Quick Links</h4>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/message" className="hover:text-white transition-colors">Resources</Link></li>
            <li><Link href="/events" className="hover:text-white transition-colors">Events</Link></li>
            <li><Link href="/give" className="hover:text-white transition-colors">Give / Sow</Link></li>
            {isLive && (
              <li>
                <Link href="/livestream" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" aria-hidden="true" />
                  Watch Live
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Community */}
        <div>
          <h4 className="font-semibold mb-6 text-sm tracking-[0.3em] uppercase" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>Community</h4>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li><Link href="/connect" className="hover:text-white transition-colors">Find a Hub (CITH)</Link></li>
            <li><Link href="/ministries" className="hover:text-white transition-colors">Grow with Us</Link></li>
            <li><Link href="/prayer" className="hover:text-white transition-colors">Prayer Requests</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-6 text-sm tracking-[0.3em] uppercase" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>Connect</h4>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} />
              <span>{address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 shrink-0" style={{ color: 'var(--gold)' }} />
              <span>{phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 shrink-0" style={{ color: 'var(--gold)' }} />
              <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
        <p>© {new Date().getFullYear()} The Ecclesia Embassy. All rights reserved.</p>
      </div>
    </footer>
  );
}
