import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xl">E</span>
            </div>
            <span className="font-bold text-xl tracking-tight">ECCLESIA</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Welcome Home. We are a community of believers dedicated to spreading the word of God and living a life of purpose.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/ministries" className="hover:text-white transition-colors">Ministries</Link></li>
            <li><Link href="/events" className="hover:text-white transition-colors">Events</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg">Connect</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link href="/connect" className="hover:text-white transition-colors">Find a Hub</Link></li>
            <li><Link href="/message" className="hover:text-white transition-colors">Latest Message</Link></li>
            <li><Link href="/give" className="hover:text-white transition-colors">Give / Sow</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg">Contact Us</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-500 shrink-0" />
              <span>123 Ecclesia Way, Faith City, FC 12345</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-500 shrink-0" />
              <span>+1 (234) 567-8900</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-500 shrink-0" />
              <span>hello@ecclesiaembassy.org</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 flex flex-col md:row items-center justify-between gap-4 text-gray-500 text-xs">
        <p>© {new Date().getFullYear()} The Ecclesia Embassy. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
