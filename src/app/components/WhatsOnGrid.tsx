"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { whatsOnCards } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { getImage } from '@/lib/image-loader';

export function WhatsOnGrid() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    initial: { y: shouldReduceMotion ? 0 : 20, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    hover: {
      y: -8,
      boxShadow: "0px 20px 30px rgba(0, 0, 0, 0.4)",
    }
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05 }
  };

  const captionVariants = {
    rest: { y: "100%" },
    hover: { y: 0 }
  };

  return (
    <section className="flex flex-col gap-12">
      <SectionHeading
        title="What's On"
        subtitle="Discover unmissable events, exclusive offers, and the finest experiences."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {whatsOnCards.map((card, i) => {
          const imageData = getImage(card.image.id);
          return (
            <motion.div
              key={card.id}
              custom={i}
              variants={cardVariants}
              initial="initial"
              whileInView="animate"
              whileHover="hover"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card className="bg-transparent border-0 shadow-none rounded-lg overflow-hidden">
                <CardContent className="p-0">
                  <Link href={card.href} className="group block relative">
                    <motion.div
                      className="aspect-[3/4] overflow-hidden rounded-lg relative"
                      variants={imageVariants}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                    >
                      <Image
                        src={imageData.imageUrl}
                        alt={card.image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        data-ai-hint={imageData.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    </motion.div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 overflow-hidden">
                      <motion.div
                        variants={captionVariants}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                         <h3 className="text-2xl font-semibold text-white -translate-y-[100%]">{card.title}</h3>
                         <div className="flex items-center text-gold font-semibold pt-1">
                           <span>Discover Now</span>
                           <ArrowUpRight className="ml-1 h-5 w-5" />
                         </div>
                      </motion.div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
