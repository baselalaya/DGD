"use client";

import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';
import { mainNavLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? 'py-2' : 'py-4'
      )}
      style={{
        backdropFilter: isScrolled ? 'blur(16px)' : 'blur(0px)',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'blur(0px)',
        backgroundColor: isScrolled ? 'hsl(var(--background) / 0.75)' : 'hsl(var(--background) / 0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link href="/" aria-label="Dubai Gold District Home">
          <motion.div
            animate={{ scale: isScrolled ? 0.92 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <Logo />
          </motion.div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {mainNavLinks.map((link) => (
            <Link key={link.text} href={link.href} className="px-4 py-2 text-foreground/80 hover:text-foreground transition-colors relative group">
              {link.text}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </Link>
          ))}
        </nav>
        <Button>Contact Us</Button>
      </div>
    </motion.header>
  );
}
