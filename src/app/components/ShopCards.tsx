
"use client";

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { shopCards } from '@/lib/data';
import { getImage } from '@/lib/image-loader';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

export function ShopCards() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1, 
      transition: { duration: 0.5, ease: 'easeOut' }
    },
  };

  const overlayVariants = {
    rest: { opacity: 0 },
    hover: { opacity: 1 },
  }

  const textVariants = {
    rest: { y: "110%" },
    hover: { y: 0, transition: { staggerChildren: 0.05 } },
  }
  
  const textItemVariants = {
    rest: { y: 20, opacity: 0 },
    hover: { y: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
  }

  return (
    <section className="flex flex-col gap-12">
      <SectionHeading
        title="Discover Our Exquisite Selections"
        subtitle="From bespoke creations to rare gems, find your next masterpiece."
      />
      <Carousel 
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {shopCards.map((card) => {
            const imageData = getImage(card.image.id);
            return (
              <CarouselItem key={card.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
                <motion.div
                  variants={cardVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, amount: 0.3 }}
                  className="h-full"
                >
                  <motion.div
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                    className="group relative aspect-[4/5] rounded-lg overflow-hidden h-full"
                  >
                    <Image
                      src={imageData.imageUrl}
                      alt={card.image.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      data-ai-hint={imageData.imageHint}
                    />
                    <motion.div 
                      variants={overlayVariants}
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white overflow-hidden">
                      <motion.div variants={textVariants}>
                        <motion.h3 variants={textItemVariants} className="text-2xl font-bold">{card.title}</motion.h3>
                        <motion.p variants={textItemVariants} className="mt-2 text-primary">{card.description}</motion.p>
                        <motion.div variants={textItemVariants} className="mt-4 inline-flex items-center text-gold-200 font-semibold">
                          Explore
                          <ArrowUpRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </motion.div>
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="left-[-1rem] sm:left-[-2rem] text-foreground hover:text-gold" />
        <CarouselNext className="right-[-1rem] sm:right-[-2rem] text-foreground hover:text-gold" />
      </Carousel>
    </section>
  );
}
