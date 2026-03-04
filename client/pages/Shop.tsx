import React, { useState } from 'react';
import { Search, SlidersHorizontal, ChevronDown, ChevronRight, Grid, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Layout } from '@/components/Layout';
import { useCart } from '@/lib/cart-context';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const allProducts = [
  {
    id: '1',
    name: 'Cyberpunk Oversized Hoodie',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    category: 'Hoodies',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '2',
    name: 'Techwear Utility Joggers',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
    category: 'Pants',
    sizes: ['30', '32', '34', '36']
  },
  {
    id: '3',
    name: 'Neon Night Graphic Tee',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '4',
    name: 'Urban Explorer Bomber Jacket',
    price: 160.00,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
    category: 'Jackets',
    sizes: ['M', 'L', 'XL']
  },
  {
    id: '5',
    name: 'Midnight Black Beanie',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800',
    category: 'Accessories',
    sizes: ['One Size']
  },
  {
    id: '6',
    name: 'Street Soul Cargo Pants',
    price: 95.00,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
    category: 'Pants',
    sizes: ['30', '32', '34']
  },
  {
    id: '7',
    name: 'Concrete Jungle Windbreaker',
    price: 110.00,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800',
    category: 'Jackets',
    sizes: ['S', 'M', 'L']
  },
  {
    id: '8',
    name: 'Underground Logo Tee',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL']
  }
];

const categories = ['All', 'Hoodies', 'Pants', 'T-Shirts', 'Jackets', 'Accessories'];

export default function Shop() {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');

  const handleAddToCart = (product: any) => {
    addItem({
      ...product,
      quantity: 1,
      size: product.sizes[0]
    });
    toast.success(`ADDED TO CART: ${product.name}`, {
      description: `Default size ${product.sizes[0]} selected`,
      action: {
        label: "VIEW CART",
        onClick: () => navigate('/cart')
      }
    });
  };

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'Price low-high') return a.price - b.price;
    if (sortBy === 'Price high-low') return b.price - a.price;
    return 0; // Featured or default
  });

  return (
    <Layout>
      <div className="container py-12">
        <div className="flex flex-col space-y-8">
          <div className="flex flex-col space-y-4">
            <h1 className="text-5xl font-display font-bold uppercase italic tracking-tighter">Shop All</h1>
            <div className="flex items-center text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              <span>Home</span>
              <ChevronRight className="mx-2 h-3 w-3" />
              <span className="text-primary">Shop</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-6 border-y py-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center flex-1 max-w-2xl">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="SEARCH PRODUCTS..."
                  className="pl-10 rounded-none border-primary/20 bg-muted/30 h-11 uppercase text-xs tracking-widest font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? 'default' : 'outline'}
                    size="sm"
                    className="rounded-none uppercase tracking-[0.2em] text-[10px] h-9 px-4 font-bold"
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {filteredProducts.length} Products
              </span>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="rounded-none uppercase tracking-[0.2em] text-[10px] h-11 font-bold border-primary/20">
                    Sort by: {sortBy} <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-none bg-background border-primary/20">
                  {['Featured', 'Price low-high', 'Price high-low'].map((option) => (
                    <DropdownMenuItem 
                      key={option}
                      className="uppercase tracking-[0.2em] text-[10px] font-bold cursor-pointer hover:bg-muted"
                      onClick={() => setSortBy(option)}
                    >
                      {option}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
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
                      <Button
                        className="w-full rounded-none uppercase font-bold tracking-widest h-12"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{product.category}</p>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-display text-xl font-bold tracking-tight uppercase italic hover:text-primary transition-colors">{product.name}</h3>
                    </Link>
                    <p className="text-lg font-bold tracking-tighter">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="text-xl font-display uppercase tracking-widest text-muted-foreground italic">No products found for your criteria.</p>
              <Button 
                variant="ghost" 
                className="mt-4 rounded-none uppercase tracking-[0.2em] font-bold"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
          
          {/* Pagination Placeholder */}
          <div className="flex justify-center pt-12">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-none border-primary/20 text-muted-foreground disabled:opacity-30" disabled>
                <ChevronDown className="h-4 w-4 rotate-90" />
              </Button>
              <Button className="h-10 w-10 rounded-none bg-primary text-primary-foreground font-bold">1</Button>
              <Button variant="outline" className="h-10 w-10 rounded-none border-primary/20 text-muted-foreground hover:bg-muted font-bold">2</Button>
              <Button variant="outline" className="h-10 w-10 rounded-none border-primary/20 text-muted-foreground hover:bg-muted font-bold">3</Button>
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-none border-primary/20 text-muted-foreground hover:bg-muted">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
