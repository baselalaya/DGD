"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { shopCards } from '@/lib/data';
import { getImage } from '@/lib/image-loader';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export function ShopCards() {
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
    hover: { scale: 1.1 }
  };
  
  const iconVariants = {
    rest: { rotate: 0 },
    hover: { rotate: -45 }
  };

  return (
    <section className="flex flex-col gap-12">
      <SectionHeading
        title="Shop Timeless Elegance"
        subtitle="Discover Dubai’s finest gold, diamond, and gemstone collections — where every piece reflects heritage, craftsmanship, and modern luxury."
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
                    className="group relative rounded-lg overflow-hidden h-[500px] shadow-lg"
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    </motion.div>
                    
                    <div className="relative p-8 text-white z-10 flex flex-col h-full justify-end">
                      <h3 className="text-3xl font-bold uppercase">{card.title}</h3>
                      <p className="mt-2 text-white max-w-xs">{card.description}</p>
                    </div>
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
