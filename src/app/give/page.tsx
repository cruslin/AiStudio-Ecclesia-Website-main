'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Landmark,
  ArrowRight,
  Copy,
  Check,
  Coins,
  Heart,
  Gift,
  Building2,
  Globe,
  CreditCard,
  Loader2,
  Sparkles,
  Mail,
  User,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const givingCategories = [
  { name: 'Tithe', desc: 'Honour the Lord', icon: Coins },
  { name: 'Offering', desc: 'Free will gift', icon: Heart },
  { name: 'Partnership', desc: 'Monthly seed', icon: Gift },
  { name: 'Project', desc: 'Building project', icon: Building2 },
  { name: 'Missions', desc: 'Kingdom spread', icon: Globe },
];

const bankAccounts = [
  { bank: 'First Bank Nigeria', account: '2012345678', name: 'The Ecclesia Embassy' },
  { bank: 'GTBank', account: '0123456789', name: 'The Ecclesia Embassy' },
];

const currencies = [
  { code: 'NGN', symbol: '₦', label: 'Naira' },
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'GBP', symbol: '£', label: 'British Pound' },
];

const presets: Record<string, number[]> = {
  NGN: [5000, 10000, 25000, 50000, 100000],
  USD: [20, 50, 100, 250, 500],
  GBP: [10, 25, 50, 100, 250],
};

export default function Give() {
  const [selectedCat, setSelectedCat] = useState<string>('Tithe');
  const [currency, setCurrency] = useState<'NGN' | 'USD' | 'GBP'>('NGN');
  const [amount, setAmount] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [copied, setCopied] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showGateway, setShowGateway] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [txnRef, setTxnRef] = useState('');

  const currentSymbol = currencies.find((c) => c.code === currency)?.symbol || '$';

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!amount || parseFloat(amount) <= 0) {
      tempErrors.amount = 'Please enter a valid amount';
    }
    if (!name.trim()) {
      tempErrors.name = 'Name is required';
    }
    if (!email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInitiatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate server-side initiation/token retrieval
    setTimeout(() => {
      setIsSubmitting(false);
      setShowGateway(true);
    }, 1200);
  };

  const handleCompletePayment = () => {
    setShowGateway(false);
    setIsSubmitting(true);
    // Simulate standard transaction verification
    setTimeout(() => {
      setIsSubmitting(false);
      setTxnRef(`TXN_${Math.random().toString(36).substring(2, 10).toUpperCase()}`);
      setShowSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setAmount('');
    setName('');
    setEmail('');
    setErrors({});
    setShowSuccess(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0d0b1d] via-[#120f24] to-[#0d0b1d] text-white">
      {/* Hero */}
      <section className="relative pt-40 pb-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(201,168,76,0.18),transparent_50%)] z-0" />
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 text-[var(--gold)]" style={{ fontFamily: 'Cinzel, serif' }}>
              Stewardship & Worship
            </p>
            <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>
              Give / Sow a Seed
            </h1>
            <div className="w-24 h-0.5 mx-auto mb-6 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent" />
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-slate-300 font-serif italic">
              &ldquo;Upon the first day of the week let every one of you lay by him in store, as God hath prospered him...&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="pb-32 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Giving Form Widget */}
            <div className="lg:col-span-7">
              <Card className="border border-white/10 bg-[#16122d]/80 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden">
                <CardContent className="p-8 md:p-10">
                  <AnimatePresence mode="wait">
                    {!showSuccess ? (
                      <motion.form
                        key="giving-form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        onSubmit={handleInitiatePayment}
                        className="space-y-8"
                      >
                        {/* Step 1: Category */}
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[var(--gold)]/25 text-[var(--gold)] text-xs font-bold font-sans">1</span>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gold)] font-sans">Select Category</h3>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                            {givingCategories.map((cat) => {
                              const Icon = cat.icon;
                              const isSelected = selectedCat === cat.name;
                              return (
                                <button
                                  type="button"
                                  key={cat.name}
                                  onClick={() => setSelectedCat(cat.name)}
                                  className={`relative border rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all duration-300 group cursor-pointer ${
                                    isSelected
                                      ? 'border-[var(--gold)] bg-[var(--gold)]/10 shadow-[0_0_15px_rgba(201,168,76,0.15)]'
                                      : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20'
                                  }`}
                                >
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
                                    isSelected ? 'bg-[var(--gold)] text-[#0e0b1e]' : 'bg-white/5 text-[var(--gold)] group-hover:bg-[var(--gold)]/10'
                                  }`}>
                                    <Icon className="w-5 h-5" />
                                  </div>
                                  <p className="font-bold text-xs uppercase tracking-wider mb-1 font-sans">{cat.name}</p>
                                  <p className="text-[10px] text-slate-400 font-serif leading-tight">{cat.desc}</p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Step 2: Amount & Currency */}
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[var(--gold)]/25 text-[var(--gold)] text-xs font-bold font-sans">2</span>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gold)] font-sans">Enter Amount</h3>
                          </div>
                          <div className="flex flex-col space-y-4">
                            <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5 self-start">
                              {currencies.map((curr) => (
                                <button
                                  type="button"
                                  key={curr.code}
                                  onClick={() => {
                                    setCurrency(curr.code as 'NGN' | 'USD' | 'GBP');
                                    setAmount('');
                                  }}
                                  className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all ${
                                    currency === curr.code
                                      ? 'bg-[var(--gold)] text-[#0e0b1e] shadow-sm'
                                      : 'text-slate-400 hover:text-white'
                                  }`}
                                >
                                  {curr.code}
                                </button>
                              ))}
                            </div>

                            <div className="relative">
                              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-semibold text-[var(--gold)]">
                                {currentSymbol}
                              </div>
                              <input
                                type="number"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => {
                                  setAmount(e.target.value);
                                  if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
                                }}
                                className={`w-full bg-white/5 border rounded-xl py-4 pl-12 pr-4 text-2xl font-bold tracking-wide focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)] transition-all ${
                                  errors.amount ? 'border-red-500 shadow-sm shadow-red-500/10' : 'border-white/10'
                                }`}
                              />
                            </div>
                            {errors.amount && (
                              <p className="text-xs text-red-400 font-sans">{errors.amount}</p>
                            )}

                            {/* Presets */}
                            <div className="flex flex-wrap gap-2 pt-1">
                              {presets[currency].map((preset) => (
                                <button
                                  type="button"
                                  key={preset}
                                  onClick={() => {
                                    setAmount(preset.toString());
                                    if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
                                  }}
                                  className="px-4 py-2 rounded-lg border border-white/5 bg-white/5 hover:bg-[var(--gold)]/10 hover:border-[var(--gold)]/30 text-xs font-bold transition-all text-slate-300 hover:text-white cursor-pointer"
                                >
                                  {currentSymbol}
                                  {preset.toLocaleString()}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Step 3: Sower's Information */}
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[var(--gold)]/25 text-[var(--gold)] text-xs font-bold font-sans">3</span>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gold)] font-sans">Sower's Information</h3>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-xs text-slate-400 font-sans uppercase tracking-wider">Full Name</label>
                              <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                                <input
                                  type="text"
                                  placeholder="John Doe"
                                  value={name}
                                  onChange={(e) => {
                                    setName(e.target.value);
                                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                                  }}
                                  className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--gold)] focus:border-[var(--gold)] transition-all ${
                                    errors.name ? 'border-red-500 shadow-sm shadow-red-500/10' : 'border-white/10'
                                  }`}
                                />
                              </div>
                              {errors.name && <p className="text-xs text-red-400 font-sans">{errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                              <label className="text-xs text-slate-400 font-sans uppercase tracking-wider">Email Address</label>
                              <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                                <input
                                  type="email"
                                  placeholder="john@example.com"
                                  value={email}
                                  onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                                  }}
                                  className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--gold)] focus:border-[var(--gold)] transition-all ${
                                    errors.email ? 'border-red-500 shadow-sm shadow-red-500/10' : 'border-white/10'
                                  }`}
                                />
                              </div>
                              {errors.email && <p className="text-xs text-red-400 font-sans">{errors.email}</p>}
                            </div>
                          </div>
                        </div>

                        {/* Submit Action */}
                        <div className="pt-2">
                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-7 rounded-xl text-sm font-bold tracking-widest uppercase cursor-pointer"
                            style={{ background: 'var(--gold)', color: 'var(--deep)' }}
                          >
                            {isSubmitting ? (
                              <span className="flex items-center gap-2">
                                <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                              </span>
                            ) : (
                              <span className="flex items-center gap-2">
                                Sow {selectedCat} <ArrowRight className="w-5 h-5" />
                              </span>
                            )}
                          </Button>
                          <div className="flex items-center justify-center gap-2 mt-4 text-[11px] text-slate-500 font-sans">
                            <CreditCard className="w-3.5 h-3.5" /> Secure payments powered by Paystack
                          </div>
                        </div>
                      </motion.form>
                    ) : (
                      /* Success Screen */
                      <motion.div
                        key="success-screen"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="text-center py-8 space-y-6"
                      >
                        <div className="w-20 h-20 bg-green-500/10 text-green-400 border border-green-500/30 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                          <Check className="w-10 h-10" />
                        </div>
                        
                        <div className="space-y-2">
                          <h2 className="text-3xl font-black uppercase tracking-wider text-[var(--gold)] font-sans">Seed Sown Successfully</h2>
                          <p className="text-slate-300 font-serif italic text-lg max-w-md mx-auto">
                            &ldquo;God loves a cheerful giver. May your seed yield a hundredfold harvest.&rdquo;
                          </p>
                        </div>

                        {/* Receipt Panel */}
                        <div className="max-w-sm mx-auto border border-white/5 bg-white/5 rounded-2xl p-6 text-left space-y-4 font-sans text-sm">
                          <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-slate-400">Sower Name</span>
                            <span className="font-semibold">{name}</span>
                          </div>
                          <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-slate-400">Category</span>
                            <span className="font-semibold">{selectedCat}</span>
                          </div>
                          <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-slate-400">Amount Sown</span>
                            <span className="font-bold text-[var(--gold)]">{currentSymbol}{parseFloat(amount).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-slate-400">Transaction ID</span>
                            <span className="font-mono text-xs">{txnRef}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Date</span>
                            <span>{new Date().toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                          </div>
                        </div>

                        <div className="pt-4">
                          <Button
                            onClick={resetForm}
                            className="px-8 py-5 rounded-xl text-xs font-bold tracking-wider uppercase border border-[var(--gold)] hover:bg-[var(--gold)]/10 text-[var(--gold)] bg-transparent cursor-pointer"
                          >
                            Sow Another Seed
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Bank Details & Scripture */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Bank Details Card */}
              <Card className="border border-white/10 bg-[#16122d]/80 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[var(--gold)]/10 flex items-center justify-center text-[var(--gold)]">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg uppercase tracking-wider font-sans">Bank Transfer</h3>
                      <p className="text-xs text-slate-400 font-sans">Direct bank deposit options</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {bankAccounts.map((b, i) => (
                      <div
                        key={i}
                        className="p-5 border border-white/5 bg-white/5 rounded-xl space-y-3 relative group overflow-hidden"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[10px] text-[var(--gold)] font-sans uppercase tracking-wider font-bold">{b.bank}</p>
                            <p className="text-2xl font-bold font-sans tracking-wide mt-1 text-white">{b.account}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-lg h-9 w-9 p-0 bg-white/5 hover:bg-[var(--gold)]/20 hover:text-white transition-colors cursor-pointer text-slate-300"
                            onClick={() => handleCopy(b.account, `${i}-acct`)}
                            title="Copy Account Number"
                          >
                            {copied === `${i}-acct` ? (
                              <Check className="w-4.5 h-4.5 text-green-400" />
                            ) : (
                              <Copy className="w-4.5 h-4.5" />
                            )}
                          </Button>
                        </div>
                        <div className="flex justify-between items-center text-xs text-slate-400 border-t border-white/5 pt-2">
                          <span className="font-sans">Account Name</span>
                          <span className="font-bold text-white font-sans">{b.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-[var(--gold)]/5 border border-[var(--gold)]/20 flex gap-3 text-xs text-slate-300 leading-relaxed font-sans">
                    <Info className="w-5 h-5 text-[var(--gold)] shrink-0" />
                    <p>
                      If you give via bank transfer, please send details / receipts to <strong className="text-white">giving@ecclesiaembassy.org</strong> or WhatsApp <strong className="text-white">+234 (0) 90 1234 5678</strong> for verification.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Scripture Quotation Card */}
              <Card className="border border-white/5 bg-[#1b1735]/40 backdrop-blur-md rounded-2xl overflow-hidden">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-8 h-8 rounded-full bg-[var(--gold)]/10 text-[var(--gold)] flex items-center justify-center mx-auto">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <blockquote className="text-lg md:text-xl font-serif italic text-slate-200 leading-relaxed">
                    &ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
                  </blockquote>
                  <p className="text-[11px] text-[var(--gold)] tracking-widest uppercase font-sans font-bold">
                    2 CORINTHIANS 9:7
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Paystack Gateways Simulated Dialog */}
      <AnimatePresence>
        {showGateway && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-white text-slate-900 rounded-2xl overflow-hidden shadow-2xl font-sans"
            >
              {/* Paystack Header */}
              <div className="bg-[#09a5db] text-white p-6 flex justify-between items-center">
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold opacity-80 font-sans">Payment Portal</h4>
                  <p className="font-bold text-lg font-sans">The Ecclesia Embassy</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono">Simulated Sandbox</span>
                  <span className="text-xs font-bold mt-1 font-sans">paystack</span>
                </div>
              </div>

              {/* Paystack Details */}
              <div className="p-6 space-y-6">
                <div className="text-center py-4 border-b border-slate-100">
                  <span className="text-slate-400 text-xs uppercase tracking-wider block mb-1">Payment Amount</span>
                  <span className="text-4xl font-extrabold text-slate-800">
                    {currentSymbol}{parseFloat(amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email Address</span>
                    <span className="font-semibold text-slate-700">{email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Category</span>
                    <span className="font-semibold text-slate-700">{selectedCat}</span>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-xs text-amber-800 leading-normal">
                  <Info className="w-5 h-5 text-amber-600 shrink-0" />
                  <p>
                    This is a simulated Paystack checkout integration. Clicking standard authorize below will process the payment safely without charging your real card.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <Button
                    onClick={handleCompletePayment}
                    className="w-full py-6 rounded-xl bg-[#3bb75e] hover:bg-[#2fa350] text-white font-bold tracking-wider text-sm transition-all cursor-pointer shadow-md"
                  >
                    Authorize Payment
                  </Button>
                  
                  <Button
                    variant="ghost"
                    onClick={() => setShowGateway(false)}
                    className="w-full py-6 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 font-semibold text-sm cursor-pointer"
                  >
                    Cancel Transaction
                  </Button>
                </div>
              </div>

              {/* Paystack Footer */}
              <div className="bg-slate-50 py-3 text-center border-t border-slate-100 text-[10px] text-slate-400">
                🔒 Secured by Paystack
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
