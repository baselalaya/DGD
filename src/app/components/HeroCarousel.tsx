"use client";

import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { heroSlides } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { getImage } from '@/lib/image-loader';
import { ArrowRight } from 'lucide-react';

export function HeroCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  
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
    <section ref={containerRef} className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden">
      <Carousel className="w-full h-full" opts={{ loop: true }}>
        <CarouselContent className="h-full">
          {heroSlides.map((slide) => {
            const imageData = getImage(slide.image.id);
            return (
              <CarouselItem key={slide.id} className="h-full">
                <div className="relative w-full h-full">
                  <motion.div style={shouldReduceMotion ? {} : { y }} className="w-full h-full">
                    <Image
                      src={imageData.imageUrl}
                      alt={slide.image.alt}
                      fill
                      priority={slide.id === 1}
                      className="object-cover"
                      data-ai-hint={imageData.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/50" />
                  </motion.div>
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
                      className="mt-4 max-w-2xl text-lg md:text-xl text-gold-200"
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
                        className="mt-8 bg-gold text-primary-foreground hover:bg-gold-200 transition-all duration-300 shadow-lg hover:shadow-gold/30"
                      >
                        <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                          {slide.cta} <ArrowRight className="ml-2 h-5 w-5" />
                        </motion.a>
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4">
          <CarouselPrevious className="static translate-y-0 text-white bg-white/10 hover:bg-white/20 border-white/20" />
          <CarouselNext className="static translate-y-0 text-white bg-white/10 hover:bg-white/20 border-white/20" />
        </div>
      </Carousel>
    </section>
  );
}
