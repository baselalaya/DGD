"use client";

import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';
import { mainNavLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SearchOverlay } from './SearchOverlay';
import type { GoldTickerProps } from './GoldTicker';
import { GoldTicker } from './GoldTicker';

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);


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
            {mainNavLinks.map((link) =>
              link.submenu ? (
                <DropdownMenu key={link.text} open={openMenu === link.text} onOpenChange={(isOpen) => setOpenMenu(isOpen ? link.text : null)}>
                  <DropdownMenuTrigger asChild>
                    <button 
                      onMouseEnter={() => setOpenMenu(link.text)}
                      className="px-4 py-2 text-foreground/80 hover:text-foreground transition-colors relative group uppercase flex items-center gap-1 outline-none"
                    >
                      {link.text}
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent onMouseLeave={() => setOpenMenu(null)} className="w-48">
                    {link.submenu.map((sublink) => (
                      <DropdownMenuItem key={sublink.text} asChild>
                        <Link href={sublink.href}>{sublink.text}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={link.text}
                  href={link.href}
                  className="px-4 py-2 text-foreground/80 hover:text-foreground transition-colors relative group uppercase"
                >
                  {link.text}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                </Link>
              )
            )}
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

                  <nav className="flex flex-col gap-2 text-lg">
                    <Accordion type="multiple" className="w-full">
                      {mainNavLinks.map((link) =>
                        link.submenu ? (
                          <AccordionItem value={link.text} key={link.text}>
                            <AccordionTrigger className="text-foreground/80 hover:text-foreground transition-colors uppercase text-lg py-3">
                              {link.text}
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="flex flex-col gap-3 pl-4 pt-2">
                                {link.submenu.map((sublink) => (
                                  <Link
                                    key={sublink.text}
                                    href={sublink.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-foreground/60 hover:text-foreground transition-colors text-base"
                                  >
                                    {sublink.text}
                                  </Link>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ) : (
                          <Link
                            key={link.text}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-3 text-foreground/80 hover:text-foreground transition-colors uppercase"
                          >
                            {link.text}
                          </Link>
                        )
                      )}
                    </Accordion>
                    <button onClick={() => { setIsSearchOpen(true); setIsMobileMenuOpen(false); }} className="py-3 text-foreground/80 hover:text-foreground transition-colors text-left uppercase text-lg">Search</button>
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
