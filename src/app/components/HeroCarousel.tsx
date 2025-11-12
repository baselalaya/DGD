"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { heroSlides } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroCarousel() {
  const shouldReduceMotion = useReducedMotion();
  const slide = heroSlides[0]; // Using the first slide for content

  const titleVariants = {
    hidden: { y: "100%" },
    visible: { 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.1 }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }
    }
  };
  
  const ctaVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }
    }
  };

  return (
    <section className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden">
      <video
        src="https://thejewelofthecreek.com/wp-content/uploads/2025/11/dgd1-video-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
        <div className="overflow-hidden">
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
          >
            {slide.title}
          </motion.h1>
        </div>
        <motion.p 
          className="mt-4 max-w-2xl text-lg md:text-xl text-primary"
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
        >
          {slide.subtitle}
        </motion.p>
        <motion.div
          variants={ctaVariants}
          initial="hidden"
          animate="visible"
        >
          <Button
            asChild
            size="lg"
            className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-gold/30"
          >
            <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              {slide.cta} <ArrowRight className="ml-2 h-5 w-5" />
            </motion.a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
