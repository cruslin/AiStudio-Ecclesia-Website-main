import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--deep)' }} className="text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--gold)' }}>
              <span className="font-bold text-xl" style={{ color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}>E</span>
            </div>
            <div>
              <span className="font-bold text-sm tracking-widest uppercase block" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>
                The Ecclesia Embassy
              </span>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
            Word, Kingdom and Worship.<br />Raising Word-cultured Ambassadors.
          </p>
          <div className="flex gap-4">
            <a href="#" className="transition-colors hover:opacity-80" style={{ color: 'rgba(255,255,255,0.6)' }}><Youtube className="w-5 h-5" /></a>
            <a href="#" className="transition-colors hover:opacity-80" style={{ color: 'rgba(255,255,255,0.6)' }}><Instagram className="w-5 h-5" /></a>
            <a href="#" className="transition-colors hover:opacity-80" style={{ color: 'rgba(255,255,255,0.6)' }}><Facebook className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm tracking-widest uppercase" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/message" className="hover:text-white transition-colors">Resources</Link></li>
            <li><Link href="/events" className="hover:text-white transition-colors">Events</Link></li>
            <li><Link href="/give" className="hover:text-white transition-colors">Give / Sow</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm tracking-widest uppercase" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>Community</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link href="/connect" className="hover:text-white transition-colors">Find a Hub (CITH)</Link></li>
            <li><Link href="/ministries" className="hover:text-white transition-colors">Grow with Us</Link></li>
            <li><Link href="/prayer" className="hover:text-white transition-colors">Prayer Requests</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm tracking-widest uppercase" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>Connect</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} />
              <span>Abuja, Nigeria</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 shrink-0" style={{ color: 'var(--gold)' }} />
              <span>+234 XXX XXX XXXX</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 shrink-0" style={{ color: 'var(--gold)' }} />
              <span>hello@theecclesiaembassy.org</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-xs" style={{ borderColor: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.4)' }}>
        <p>© {new Date().getFullYear()} The Ecclesia Embassy. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
