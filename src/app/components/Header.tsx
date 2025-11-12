"use client";

import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';
import { mainNavLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { SearchOverlay } from './SearchOverlay';
import type { GoldTickerProps } from './GoldTicker';
import { GoldTicker } from './GoldTicker';

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <GoldTicker onSearchClick={() => setIsSearchOpen(true)} />
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled ? 'py-2' : 'py-4'
        )}
        style={{
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          backgroundColor: 'hsl(var(--background) / 0.85)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link href="/" aria-label="Dubai Gold District Home" onClick={() => setIsMobileMenuOpen(false)}>
            <motion.div
              animate={{ scale: isScrolled ? 0.92 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Logo />
            </motion.div>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {mainNavLinks.map((link) => (
              <Link key={link.text} href={link.href} className="px-4 py-2 text-foreground/80 hover:text-foreground transition-colors relative group uppercase">
                {link.text}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <Button>START A NEW BUSINESS</Button>
          </div>

          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[80vw] bg-background/90 backdrop-blur-xl">
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center mb-8">
                    <Link href="/" aria-label="Dubai Gold District Home" onClick={() => setIsMobileMenuOpen(false)}>
                        <Logo />
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                      <X className="h-6 w-6" />
                    </Button>
                  </div>

                  <nav className="flex flex-col gap-6 text-lg">
                    {mainNavLinks.map((link) => (
                      <Link
                        key={link.text}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-foreground/80 hover:text-foreground transition-colors uppercase"
                      >
                        {link.text}
                      </Link>
                    ))}
                     <button onClick={() => { setIsSearchOpen(true); setIsMobileMenuOpen(false); }} className="text-foreground/80 hover:text-foreground transition-colors text-left uppercase">Search</button>
                  </nav>
                  <div className="mt-auto">
                      <Button className="w-full" size="lg">START A NEW BUSINESS</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <SearchOverlay isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
    </>
  );
}
