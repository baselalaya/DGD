"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useRef } from 'react';

interface SearchOverlayProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function SearchOverlay({ isOpen, setIsOpen }: SearchOverlayProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const contentVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { delay: 0.1, duration: 0.3, ease: 'easeOut' } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80"
          style={{
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={overlayVariants}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="w-full max-w-2xl px-4"
            variants={contentVariants}
          >
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
              <Input
                ref={inputRef}
                type="search"
                placeholder="Search for shops, restaurants, or experiences..."
                className="h-16 w-full rounded-full pl-16 pr-8 text-lg border-2 border-border focus:border-gold focus:ring-gold"
              />
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">Press Esc to close</p>
          </motion.div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-foreground/70 hover:text-foreground"
            aria-label="Close search"
          >
            <X className="h-8 w-8" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
