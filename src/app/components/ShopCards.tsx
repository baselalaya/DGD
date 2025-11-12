"use client";

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { shopCards } from '@/lib/data';
import { getImage } from '@/lib/image-loader';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export function ShopCards() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    initial: { opacity: 0, scale: 0.95 },
    inView: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const imageVariants = {
    rest: { scale: 1.05 },
    hover: { scale: 1.15 }
  };
  
  const overlayVariants = {
    rest: { opacity: 0 },
    hover: { opacity: 1 }
  };

  const contentVariants = {
    rest: { y: 10, opacity: 0 },
    hover: { y: 0, opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } }
  };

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
          {shopCards.map((card, index) => {
            const imageData = getImage(card.image.id);
            return (
              <CarouselItem key={card.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <motion.div
                  variants={cardVariants}
                  initial="initial"
                  whileInView="inView"
                  viewport={{ once: true, amount: 0.3 }}
                  className="h-full"
                >
                  <motion.div
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                    className="group relative rounded-lg overflow-hidden h-[500px] shadow-lg flex flex-col justify-end"
                  >
                    <motion.div 
                      className="absolute inset-0"
                      variants={imageVariants}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Image
                        src={imageData.imageUrl}
                        alt={card.image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={imageData.imageHint}
                      />
                    </motion.div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                      variants={overlayVariants}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                    <motion.div
                      className="relative p-8 text-white z-10"
                      variants={contentVariants}
                    >
                      <motion.h3 variants={contentVariants} className="text-3xl font-bold">{card.title}</motion.h3>
                      <motion.p variants={contentVariants} className="mt-2 text-primary">{card.description}</motion.p>
                      <motion.div variants={contentVariants} className="mt-6 inline-flex items-center text-gold-200 font-semibold text-lg">
                        Explore
                        <ArrowUpRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 bg-background/50 hover:bg-background border-2 border-gold text-gold hover:text-gold-200" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 bg-background/50 hover:bg-background border-2 border-gold text-gold hover:text-gold-200" />
      </Carousel>
    </section>
  );
}