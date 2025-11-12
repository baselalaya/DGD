"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Instagram } from 'lucide-react';
import { instagramTiles } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { SectionHeading } from './SectionHeading';
import { getImage } from '@/lib/image-loader';
import { motion } from 'framer-motion';

export function InstagramGrid() {
  return (
    <section className="flex flex-col items-center gap-8">
      <SectionHeading
        title="Check out Gold District on Instagram"
        subtitle="Get a glimpse of the luxury and lifestyle at the Dubai Gold District."
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4 w-full">
        {instagramTiles.map((tile, index) => {
          const imageData = getImage(tile.image.id);
          return (
            <Link href="#" key={tile.id} className="group relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={imageData.imageUrl}
                alt={tile.image.alt}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16.6vw"
                data-ai-hint={imageData.imageHint}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          );
        })}
      </div>
      <Button asChild size="lg">
        <Link href="#" className="inline-flex items-center">
          Visit Our Instagram
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </Button>
    </section>
  );
}
