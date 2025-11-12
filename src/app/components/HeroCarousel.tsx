"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { heroSlides } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { GeometricPattern } from './GeometricPattern';

export function HeroCarousel() {
  const shouldReduceMotion = useReducedMotion();
  const slide = heroSlides[0]; // Using the first slide for content

  const titleContainerVariants = {
    hidden: {},
    visible: { 
      transition: { staggerChildren: 0.1 }
    }
  };

  const titleLineVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { 
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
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
      <GeometricPattern />
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
        <motion.h1 
          className="text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tight text-white max-w-4xl"
          variants={titleContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {slide.title.map((line, index) => (
            <div key={index} className="overflow-visible">
              <motion.span className="block" variants={titleLineVariants}>
                {line}
              </motion.span>
            </div>
          ))}
        </motion.h1>
        <motion.p 
          className="mt-6 max-w-xl text-lg md:text-xl text-white"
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
            className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-primary/30"
          >
            <motion.a href="#">
              {slide.cta} <ArrowRight className="ml-2 h-5 w-5" />
            </motion.a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
