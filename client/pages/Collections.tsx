import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/Layout';
import { Marquee } from '@/components/Marquee';

const collections = [
  {
    id: 'midnight-city',
    name: 'Midnight City',
    description: 'Inspired by the neon-lit streets of the underground metropolis. Dark aesthetics meet futuristic silhouettes.',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=1200',
    itemCount: 12,
    tag: 'Limited Edition'
  },
  {
    id: 'cyberpunk-2024',
    name: 'Cyberpunk 2024',
    description: 'The definitive techwear collection. Functional, water-resistant, and built for the urban explorer.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1200',
    itemCount: 8,
    tag: 'Trending'
  },
  {
    id: 'underground-essentials',
    name: 'Underground Essentials',
    description: 'The foundation of the UA wardrobe. Minimalist basics with premium materials and signature branding.',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1200',
    itemCount: 24,
    tag: 'Classic'
  }
];

export default function Collections() {
  return (
    <Layout>
      <div className="container py-12">
        <div className="flex flex-col space-y-4 mb-12">
          <h1 className="text-6xl font-display font-bold uppercase italic tracking-tighter">Collections</h1>
          <div className="flex items-center text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
            <span>Home</span>
            <ChevronRight className="mx-2 h-3 w-3" />
            <span className="text-primary">Collections</span>
          </div>
        </div>

        <div className="space-y-24">
          {collections.map((col, idx) => (
            <div 
              key={col.id} 
              className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center group`}
            >
              <div className="w-full lg:w-3/5 aspect-video overflow-hidden bg-muted relative">
                <img 
                  src={col.image} 
                  alt={col.name} 
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" 
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-primary px-4 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-primary-foreground italic">
                    {col.tag}
                  </span>
                </div>
              </div>
              
              <div className="w-full lg:w-2/5 space-y-6">
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground italic">
                    {col.itemCount} Items Available
                  </p>
                  <h2 className="text-5xl font-display font-bold uppercase italic tracking-tighter leading-none">
                    {col.name}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium italic leading-relaxed max-w-md">
                  {col.description}
                </p>
                <div className="pt-4">
                  <Link to="/shop">
                    <Button size="lg" className="h-14 px-10 rounded-none font-bold uppercase tracking-[0.2em] italic group/btn">
                      Explore Collection <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="bg-primary text-primary-foreground py-8 mt-24 border-y overflow-hidden whitespace-nowrap">
        <Marquee speed={30} className="[--gap:6rem]">
          {Array(10).fill(null).map((_, i) => (
            <span key={i} className="text-6xl font-display font-bold uppercase italic tracking-[0.1em] opacity-80">
              UA COLLECTIONS • THE STREETS ARE OUR RUNWAY • UA COLLECTIONS •
            </span>
          ))}
        </Marquee>
      </div>
    </Layout>
  );
}
