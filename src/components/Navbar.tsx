'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { doc, onSnapshot } from 'firebase/firestore';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { db } from '@/lib/firebase';
import type { SiteConfig } from '@/lib/collections';

const navLinks = [
  { name: 'Home',      href: '/'           },
  { name: 'About',     href: '/about'       },
  { name: 'Resources', href: '/message'     },
  { name: 'Events',    href: '/events'      },
  { name: 'CITH',      href: '/connect'     },
  { name: 'Give',      href: '/give'        },
  { name: 'Prayer',    href: '/prayer'      },
  { name: 'Grow',      href: '/ministries'  },
  { name: 'Live',      href: '/livestream'  },
];

// ── Sub-components defined outside Navbar to avoid re-creation on every render ──

type NavLinkType = typeof navLinks[number];

interface NavItemProps {
  link: NavLinkType;
  isScrolled: boolean;
  isLive: boolean;
}

function NavItem({ link, isScrolled, isLive }: NavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === link.href;
  const showLiveDot = link.href === '/livestream' && isLive;

  return (
    <Link
      href={link.href}
      className={cn(
        'text-sm font-semibold transition-colors hover:text-[var(--gold)] flex items-center gap-1.5',
        isScrolled ? 'text-slate-700' : 'text-white',
        isActive && 'text-[var(--gold)]',
      )}
    >
      {showLiveDot && (
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" aria-label="Live now" />
      )}
      {link.name}
    </Link>
  );
}

interface MobileNavItemProps {
  link: NavLinkType;
  isLive: boolean;
}

function MobileNavItem({ link, isLive }: MobileNavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === link.href;
  const showLiveDot = link.href === '/livestream' && isLive;

  return (
    <Link
      href={link.href}
      className={cn(
        'text-2xl font-bold transition-colors flex items-center gap-3',
        isActive ? 'text-[var(--gold)]' : 'text-slate-900',
      )}
    >
      {showLiveDot && (
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" aria-label="Live now" />
      )}
      {link.name}
    </Link>
  );
}

// ── Main Navbar ──────────────────────────────────────────────────────────────

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLive, setIsLive]         = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'site_config', 'main'), (snap) => {
      if (snap.exists()) {
        const data = snap.data() as SiteConfig;
        setIsLive(Boolean(data.livestreamUrl));
      }
    });
    return () => unsub();
  }, []);

  return (
    <nav
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-white/90 backdrop-blur-xl border-b border-white/80 shadow-sm' : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--gold)' }}>
            <span className="font-bold text-xl" style={{ color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}>E</span>
          </div>
          <span
            className={cn('font-bold text-sm tracking-widest uppercase transition-colors', isScrolled ? 'text-black' : 'text-white')}
            style={{ fontFamily: 'Cinzel, serif', letterSpacing: '2px' }}
          >
            The Ecclesia Embassy
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavItem key={link.name} link={link} isScrolled={isScrolled} isLive={isLive} />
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
                  <MobileNavItem key={link.name} link={link} isLive={isLive} />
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
