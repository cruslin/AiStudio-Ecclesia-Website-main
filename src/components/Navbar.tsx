'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/', isExternal: false },
  { name: 'About', href: '/about', isExternal: false },
  { name: 'Resources', href: '/message', isExternal: false },
  { name: 'Events', href: '/events', isExternal: false },
  { name: 'CITH', href: '/connect', isExternal: false },
  { name: 'Give', href: '/give', isExternal: false },
  { name: 'Prayer', href: '/prayer', isExternal: false },
  { name: 'Grow', href: '/ministries', isExternal: false },
  { name: 'Live', href: '/livestream', isExternal: false },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavItem = ({ link }: { link: typeof navLinks[0] }) => {
    const isActive = pathname === link.href;
    const isLive = link.href === '/livestream';
    const className = cn(
      'text-sm font-semibold transition-colors hover:text-[var(--gold)]',
      isScrolled ? 'text-slate-700' : 'text-white',
      isActive && 'text-[var(--gold)]'
    );

    return (
      <Link href={link.href} className={cn(className, 'flex items-center gap-1.5')}>
        {isLive && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
        {link.name}
      </Link>
    );
  };

  const MobileNavItem = ({ link }: { link: typeof navLinks[0] }) => {
    const isActive = pathname === link.href;
    const className = cn(
      'text-2xl font-bold transition-colors',
      isActive ? 'text-[var(--gold)]' : 'text-slate-900'
    );

    return (
      <Link href={link.href} className={className}>
        {link.name}
      </Link>
    );
  };

  return (
    <nav
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-white/90 backdrop-blur-xl border-b border-white/80 shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--gold)' }}>
            <span className="font-bold text-xl" style={{ color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}>E</span>
          </div>
          <span className={cn(
            "font-bold text-sm tracking-widest uppercase transition-colors",
            isScrolled ? "text-black" : "text-white"
          )} style={{ fontFamily: 'Cinzel, serif', letterSpacing: '2px' }}>
            The Ecclesia Embassy
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavItem key={link.name} link={link} />
          ))}
          <Link href="/connect">
            <Button
              className="rounded-sm px-5 text-xs font-bold tracking-widest uppercase"
              style={{ background: 'var(--gold)', color: 'var(--deep)', fontFamily: 'inherit' }}
            >
              New Here?
            </Button>
          </Link>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className={isScrolled ? 'text-slate-700' : 'text-white'} />}
            >
              <Menu className="w-6 h-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[360px]">
              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <MobileNavItem key={link.name} link={link} />
                ))}
                <Link href="/connect" className="w-full">
                  <Button className="w-full py-5 text-lg rounded-full mt-4" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
                    New Here?
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
