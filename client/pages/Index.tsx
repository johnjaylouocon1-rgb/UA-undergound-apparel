import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Zap, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { Marquee } from '@/components/Marquee';

const featuredProducts = [
  {
    id: '1',
    name: 'Cyberpunk Oversized Hoodie',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    category: 'Hoodies'
  },
  {
    id: '2',
    name: 'Techwear Utility Joggers',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
    category: 'Pants'
  },
  {
    id: '3',
    name: 'Neon Night Graphic Tee',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    category: 'T-Shirts'
  },
  {
    id: '4',
    name: 'Urban Explorer Bomber Jacket',
    price: 160.00,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
    category: 'Jackets'
  }
];

const categories = [
  { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
  { name: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800' },
  { name: 'Outerwear', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800' }
];

export default function Index() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden bg-black text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="h-full w-full object-cover opacity-60 grayscale"
          />
        </div>
        <div className="container relative flex h-full flex-col justify-center items-start">
          <span className="mb-4 inline-block bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-primary-foreground">
            New Drop Available Now
          </span>
          <h1 className="mb-6 max-w-4xl font-display text-6xl font-bold leading-[0.9] tracking-tighter sm:text-8xl md:text-9xl uppercase italic">
            Define the <br />
            <span className="text-transparent border-t-0 border-x-0 border-b-0" style={{ WebkitTextStroke: '2px white' }}>Underground</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg text-white/80 uppercase tracking-widest font-medium">
            Limited release streetwear designed for the city dwellers and culture seekers.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/shop">
              <Button size="lg" className="h-14 px-10 rounded-none bg-white text-black hover:bg-white/90 font-bold uppercase tracking-widest transition-all">
                Shop The Drop <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/collections">
              <Button size="lg" variant="outline" className="h-14 px-10 rounded-none border-2 border-white text-white hover:bg-white hover:text-black font-bold uppercase tracking-widest transition-all">
                View Collections
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-8 right-8 hidden lg:block">
          <div className="flex flex-col items-end gap-2 border-r-2 border-white pr-4">
            <span className="text-sm font-bold uppercase tracking-widest">Est. 2024</span>
            <span className="text-[10px] uppercase tracking-[0.4em] opacity-60 italic">UA Underground Apparel</span>
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="bg-primary text-primary-foreground py-4 border-y overflow-hidden whitespace-nowrap">
        <Marquee speed={20} className="[--gap:4rem]">
          {Array(10).fill(null).map((_, i) => (
            <span key={i} className="text-2xl font-display font-bold uppercase italic tracking-widest">
              NEW DROP AVAILABLE • UA UNDERGROUND • LIMITED EDITION • STREETWEAR CULTURE •
            </span>
          ))}
        </Marquee>
      </div>

      {/* Featured Products */}
      <section className="container py-24">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold italic tracking-tighter">Featured Products</h2>
            <p className="text-muted-foreground uppercase tracking-widest text-sm font-medium">Our most wanted underground pieces.</p>
          </div>
          <Link to="/shop" className="group flex items-center text-sm font-bold uppercase tracking-widest">
            See All Products <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group relative flex flex-col space-y-4">
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                </Link>
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Button className="w-full rounded-none uppercase font-bold tracking-widest h-12">
                    Add to Cart
                  </Button>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{product.category}</p>
                <h3 className="font-display text-xl font-bold tracking-tight uppercase italic">{product.name}</h3>
                <p className="text-lg font-bold tracking-tighter">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Highlights */}
      <section className="bg-black text-white py-24 overflow-hidden">
        <div className="container">
          <div className="mb-16 text-center space-y-4">
            <h2 className="text-5xl font-bold italic tracking-tighter uppercase">Shop by Category</h2>
            <div className="mx-auto h-1 w-24 bg-white"></div>
          </div>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link 
                key={category.name} 
                to="/shop" 
                className="group relative h-[400px] overflow-hidden"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale"
                />
                <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-4xl font-display font-bold uppercase italic tracking-widest transition-transform group-hover:scale-110">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container py-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-b">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="h-16 w-16 flex items-center justify-center bg-muted rounded-full">
            <Truck className="h-8 w-8" />
          </div>
          <h3 className="font-bold uppercase tracking-widest italic">Fast Shipping</h3>
          <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium leading-relaxed">
            Quick worldwide delivery on all underground drops.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="h-16 w-16 flex items-center justify-center bg-muted rounded-full">
            <Shield className="h-8 w-8" />
          </div>
          <h3 className="font-bold uppercase tracking-widest italic">Secure Payment</h3>
          <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium leading-relaxed">
            All transactions are encrypted and 100% secure.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="h-16 w-16 flex items-center justify-center bg-muted rounded-full">
            <Zap className="h-8 w-8" />
          </div>
          <h3 className="font-bold uppercase tracking-widest italic">Limited Edition</h3>
          <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium leading-relaxed">
            Exclusive designs that won't be restocked. Ever.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=2000"
            alt="CTA Background"
            className="h-full w-full object-cover opacity-10 grayscale"
          />
        </div>
        <div className="container relative z-10 text-center space-y-8">
          <h2 className="text-6xl md:text-8xl font-display font-bold uppercase italic tracking-tighter leading-none">
            Join the <br />
            Movement
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground uppercase tracking-[0.2em] font-medium italic">
            Be part of the underground culture. Get early access to drops.
          </p>
          <div className="pt-4">
            <Link to="/register">
              <Button size="lg" className="h-16 px-16 rounded-none text-lg font-bold uppercase tracking-[0.2em]">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
