
"use client";

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { shopCards } from '@/lib/data';
import { getImage } from '@/lib/image-loader';
import { cn } from '@/lib/utils';

export function ShopCards() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: 'easeOut'
      }
    }),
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {shopCards.map((card, index) => {
          const imageData = getImage(card.image.id);
          const isFeatured = index === 0;
          return (
            <motion.div
              key={card.id}
              variants={cardVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              custom={index}
              className={cn(
                "h-full",
                isFeatured && "lg:col-span-1 lg:row-span-2"
              )}
            >
              <motion.div
                initial="rest"
                whileHover="hover"
                animate="rest"
                className="group relative rounded-lg overflow-hidden h-full shadow-lg"
                style={{ aspectRatio: isFeatured ? '9 / 10' : '4 / 5' }}
              >
                <Image
                  src={imageData.imageUrl}
                  alt={card.image.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  sizes={isFeatured 
                    ? "(max-width: 768px) 100vw, 33vw" 
                    : "(max-width: 1024px) 50vw, 33vw"}
                  data-ai-hint={imageData.imageHint}
                />
                <motion.div 
                  variants={overlayVariants}
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white overflow-hidden">
                  <motion.div variants={textVariants}>
                    <motion.h3 variants={textItemVariants} className={cn("font-bold", isFeatured ? "text-3xl" : "text-2xl")}>{card.title}</motion.h3>
                    <motion.p variants={textItemVariants} className="mt-2 text-primary">{card.description}</motion.p>
                    <motion.div variants={textItemVariants} className="mt-4 inline-flex items-center text-gold-200 font-semibold">
                      Explore
                      <ArrowUpRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
