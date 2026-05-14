'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await addDoc(collection(db, 'contacts'), {
        ...form,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setForm({ firstName: '', lastName: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Reach Out</p>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
              Have a question, a prayer request, or want to register a hub? We&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-sm border border-gray-100">
            <h2 className="text-3xl font-bold mb-8">Send us a message</h2>

            {status === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl text-green-700 font-medium">
                Message sent! We'll get back to you shortly.
              </div>
            )}
            {status === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 font-medium">
                Something went wrong. Please try again.
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-400">First Name</label>
                  <Input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    required
                    className="rounded-xl py-6 border-gray-100 focus:border-black transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Last Name</label>
                  <Input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    required
                    className="rounded-xl py-6 border-gray-100 focus:border-black transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Email Address</label>
                <Input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="rounded-xl py-6 border-gray-100 focus:border-black transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Subject</label>
                <Input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                  className="rounded-xl py-6 border-gray-100 focus:border-black transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Message</label>
                <Textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  required
                  className="rounded-xl min-h-[150px] border-gray-100 focus:border-black transition-colors"
                />
              </div>
              <Button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-8 rounded-2xl text-lg font-bold group"
              >
                {status === 'loading' ? 'Sending...' : (
                  <>Send Message <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                )}
              </Button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-12 py-8">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 shrink-0">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Visit Us</h4>
                    <p className="text-gray-500">Abuja, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 shrink-0">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <p className="text-gray-500">+234 XXX XXX XXXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 shrink-0">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email Us</h4>
                    <p className="text-gray-500">hello@theecclesiaembassy.org</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Office Hours</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-500">
                  <Clock className="w-5 h-5" />
                  <span>Monday — Friday: 9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex items-center gap-4 text-gray-500">
                  <Clock className="w-5 h-5" />
                  <span>Saturday: Closed</span>
                </div>
                <div className="flex items-center gap-4 text-gray-500">
                  <Clock className="w-5 h-5" />
                  <span>Sunday: 8:00 AM - 2:00 PM</span>
                </div>
              </div>
            </div>

            <div className="p-8 bg-black text-white rounded-3xl">
              <div className="flex items-center gap-4 mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">Prayer Request?</h3>
              </div>
              <p className="text-gray-400 mb-6">Our intercession team is ready to stand with you in prayer. Share your request and we will pray with you.</p>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-xl w-full">
                Submit Prayer Request
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-gray-200 relative overflow-hidden">
        <img
          src="https://picsum.photos/seed/map/1920/400"
          alt="Map"
          className="w-full h-full object-cover grayscale opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold">The Ecclesia Embassy</p>
              <p className="text-xs text-gray-500">Get Directions</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
