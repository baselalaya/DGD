"use client";

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { shopCards } from '@/lib/data';
import { getImage } from '@/lib/image-loader';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

export function ShopCards() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    initial: { scale: shouldReduceMotion ? 1 : 0.98, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1, 
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(214, 179, 106, 0.15)",
    }
  };

  return (
    <section className="flex flex-col gap-12">
      <SectionHeading
        title="Discover Our Exquisite Selections"
        subtitle="From bespoke creations to rare gems, find your next masterpiece."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {shopCards.map((card) => {
          const imageData = getImage(card.image.id);
          return (
            <motion.div
              key={card.id}
              variants={cardVariants}
              initial="initial"
              whileInView="animate"
              whileHover="hover"
              viewport={{ once: true, amount: 0.3 }}
              className="group"
            >
              <Card className="h-full bg-bg-2 border-border/70 rounded-lg overflow-hidden transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={imageData.imageUrl}
                      alt={card.image.alt}
                      fill
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      data-ai-hint={imageData.imageHint}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground">{card.title}</h3>
                    <p className="mt-2 text-muted-foreground">{card.description}</p>
                    <div
                      className="inline-flex items-center mt-4 text-gold font-medium transition-all transform group-hover:translate-x-1"
                    >
                      Explore
                      <ArrowUpRight className="ml-1 h-4 w-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
