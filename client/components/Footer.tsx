import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-background pt-16 pb-8">
      <div className="container grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
        <div className="md:col-span-2 flex flex-col space-y-4">
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-display text-3xl font-bold tracking-tighter uppercase">
              UA Underground Apparel
            </span>
          </Link>
          <p className="max-w-md text-sm text-muted-foreground uppercase tracking-wider leading-relaxed">
            The original underground apparel brand. We create limited edition streetwear inspired by the city and the subcultures within it.
          </p>
          <div className="flex gap-4 pt-4">
            <Button variant="outline" size="icon" className="h-9 w-9 border-muted-foreground/20 hover:bg-muted-foreground/10 rounded-full">
              <Instagram className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9 border-muted-foreground/20 hover:bg-muted-foreground/10 rounded-full">
              <Twitter className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9 border-muted-foreground/20 hover:bg-muted-foreground/10 rounded-full">
              <Facebook className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9 border-muted-foreground/20 hover:bg-muted-foreground/10 rounded-full">
              <Youtube className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-2">
          <div className="flex flex-col space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Shop</h3>
            <ul className="flex flex-col space-y-3 text-sm text-muted-foreground uppercase tracking-widest font-medium">
              <li><Link to="/shop" className="hover:text-primary transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-colors">Best Sellers</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-colors">Shop All</Link></li>
              <li><Link to="/collections" className="hover:text-primary transition-colors">Collections</Link></li>
            </ul>
          </div>
          <div className="flex flex-col space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Customer Support</h3>
            <ul className="flex flex-col space-y-3 text-sm text-muted-foreground uppercase tracking-widest font-medium">
              <li><Link to="/faq" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Join the Underground</h3>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
            Be the first to know about new drops and exclusive events.
          </p>
          <div className="flex space-x-2">
            <Input
              type="email"
              placeholder="YOUR@EMAIL.COM"
              className="flex-1 rounded-none border-x-0 border-t-0 border-b-2 border-primary/20 bg-transparent px-0 focus-visible:ring-0 uppercase text-xs tracking-widest h-10"
            />
            <Button variant="ghost" size="icon" className="h-10 w-10 hover:bg-transparent">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      <div className="container mt-16 flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-muted-foreground/10">
        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium">
          &copy; {new Date().getFullYear()} UA Underground Apparel. All rights reserved.
        </p>
        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium">
          Built for the streets. Inspired by the city.
        </p>
      </div>
    </footer>
  );
};
