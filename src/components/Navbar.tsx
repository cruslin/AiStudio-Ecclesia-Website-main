'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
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
    const className = cn(
      'text-sm font-medium transition-colors hover:opacity-70',
      isScrolled ? 'text-black' : 'text-white',
      isActive && (isScrolled ? 'text-primary' : 'text-white/70')
    );

    return (
      <Link href={link.href} className={className}>
        {link.name}
      </Link>
    );
  };

  const MobileNavItem = ({ link }: { link: typeof navLinks[0] }) => {
    const isActive = pathname === link.href;
    const className = cn(
      "text-2xl font-bold transition-colors hover:text-primary",
      isActive ? "text-primary" : "text-black"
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
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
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
              render={<Button variant="ghost" size="icon" className={isScrolled ? "text-black" : "text-white"} />}
            >
              <Menu className="w-6 h-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <MobileNavItem key={link.name} link={link} />
                ))}
                <Link href="/connect" className="w-full">
                  <Button className="w-full py-6 text-lg rounded-sm mt-4" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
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
