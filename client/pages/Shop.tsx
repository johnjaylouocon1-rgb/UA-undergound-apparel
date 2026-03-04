import React, { useState } from 'react';
import { Search, SlidersHorizontal, ChevronDown, ChevronRight, Grid, List, X, Filter, Eye, ShoppingBag, Heart, Share2, Plus, Minus } from 'lucide-react';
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
  },
  {
    id: '9',
    name: 'Stealth Cargo Vest',
    price: 135.00,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800',
    category: 'Outerwear',
    sizes: ['M', 'L', 'XL']
  },
  {
    id: '10',
    name: 'Neon Tech Runners',
    price: 185.00,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800',
    category: 'Footwear',
    sizes: ['40', '41', '42', '43']
  }
];

const categories = ['All', 'Hoodies', 'Pants', 'T-Shirts', 'Jackets', 'Accessories', 'Outerwear', 'Footwear'];
const priceRanges = [
  { label: 'All', min: 0, max: 1000 },
  { label: '$0 - $50', min: 0, max: 50 },
  { label: '$51 - $100', min: 51, max: 100 },
  { label: '$101 - $200', min: 101, max: 200 },
  { label: '$200+', min: 201, max: 1000 }
];

export default function Shop() {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
  const [sortBy, setSortBy] = useState('Featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<any>(null);
  const [quickViewQuantity, setQuickViewQuantity] = useState(1);
  const [quickViewSize, setQuickViewSize] = useState('');

  const handleAddToCart = (product: any, quantity = 1, size?: string) => {
    addItem({
      ...product,
      quantity,
      size: size || product.sizes[0]
    });
    toast.success(`ADDED TO CART: ${product.name}`, {
      description: `Quantity: ${quantity} | Size: ${size || product.sizes[0]}`,
      action: {
        label: "VIEW CART",
        onClick: () => navigate('/cart')
      }
    });
    if (quickViewProduct) setQuickViewProduct(null);
  };

  const openQuickView = (product: any) => {
    setQuickViewProduct(product);
    setQuickViewQuantity(1);
    setQuickViewSize(product.sizes[0]);
  };

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = product.price >= selectedPriceRange.min && product.price <= selectedPriceRange.max;
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'Price low-high') return a.price - b.price;
    if (sortBy === 'Price high-low') return b.price - a.price;
    return 0; // Featured or default
  });

  return (
    <Layout>
      <div className="container py-12">
        <div className="flex flex-col space-y-8">
          {/* Header section */}
          <div className="flex flex-col space-y-4">
            <h1 className="text-5xl font-display font-bold uppercase italic tracking-tighter">Shop All</h1>
            <div className="flex items-center text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              <span>Home</span>
              <ChevronRight className="mx-2 h-3 w-3" />
              <span className="text-primary">Shop</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:flex flex-col space-y-8 w-64 shrink-0">
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] border-b pb-2">Category</h3>
                <div className="flex flex-col space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`text-[10px] uppercase tracking-widest text-left font-bold transition-all hover:translate-x-1 ${selectedCategory === cat ? 'text-primary underline underline-offset-4' : 'text-muted-foreground'}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] border-b pb-2">Price Range</h3>
                <div className="flex flex-col space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.label}
                      className={`text-[10px] uppercase tracking-widest text-left font-bold transition-all hover:translate-x-1 ${selectedPriceRange.label === range.label ? 'text-primary underline underline-offset-4' : 'text-muted-foreground'}`}
                      onClick={() => setSelectedPriceRange(range)}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-muted/30 p-4 border border-primary/5">
                <p className="text-[10px] font-bold uppercase tracking-widest italic mb-2">Need Help?</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium italic leading-relaxed">
                  Our customer service is available 24/7. Contact us at <Link to="/contact" className="text-primary underline">support@ua.com</Link>
                </p>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 space-y-8">
              <div className="flex flex-col md:flex-row justify-between gap-6 border-y py-6">
                <div className="flex flex-col sm:flex-row gap-4 items-center flex-1">
                  <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="SEARCH PRODUCTS..."
                      className="pl-10 rounded-none border-primary/20 bg-muted/30 h-11 uppercase text-xs tracking-widest font-medium"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    className="lg:hidden rounded-none uppercase tracking-[0.2em] text-[10px] h-11 font-bold border-primary/20"
                    onClick={() => setShowMobileFilters(true)}
                  >
                    <Filter className="mr-2 h-4 w-4" /> Filter
                  </Button>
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
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="group relative flex flex-col space-y-4">
                      <div className="aspect-[3/4] overflow-hidden bg-muted relative">
                        <Link to={`/product/${product.id}`}>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                          />
                        </Link>
                        <div className="absolute top-4 left-4">
                          <span className="bg-primary px-2 py-0.5 text-[8px] font-bold uppercase tracking-widest text-primary-foreground">
                            {product.category}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 bg-background/50 backdrop-blur-sm rounded-none border border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => openQuickView(product)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <Button
                            className="w-full rounded-none uppercase font-bold tracking-widest h-12"
                            onClick={() => handleAddToCart(product)}
                          >
                            Add to Cart
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-1 text-center">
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
                      setSelectedPriceRange(priceRanges[0]);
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
        </div>
      </div>

      {/* Mobile Filter Drawer Overlay */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-[100] lg:hidden animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)} />
          <div className="absolute right-0 top-0 h-full w-[300px] bg-background p-8 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold uppercase italic tracking-tighter">Filters</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowMobileFilters(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] border-b pb-2">Category</h3>
                <div className="flex flex-col space-y-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`text-[10px] uppercase tracking-widest text-left font-bold transition-all ${selectedCategory === cat ? 'text-primary underline underline-offset-4' : 'text-muted-foreground'}`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setShowMobileFilters(false);
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] border-b pb-2">Price Range</h3>
                <div className="flex flex-col space-y-3">
                  {priceRanges.map((range) => (
                    <button
                      key={range.label}
                      className={`text-[10px] uppercase tracking-widest text-left font-bold transition-all ${selectedPriceRange.label === range.label ? 'text-primary underline underline-offset-4' : 'text-muted-foreground'}`}
                      onClick={() => {
                        setSelectedPriceRange(range);
                        setShowMobileFilters(false);
                      }}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setQuickViewProduct(null)} />
          <div className="relative w-full max-w-4xl bg-background overflow-hidden animate-in zoom-in-95 duration-300">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4 z-10 rounded-none h-10 w-10 hover:bg-muted"
              onClick={() => setQuickViewProduct(null)}
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="h-full w-full object-cover grayscale transition-all hover:grayscale-0"
                />
              </div>
              <div className="p-8 sm:p-12 space-y-8 flex flex-col justify-center">
                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">{quickViewProduct.category}</p>
                  <h2 className="text-4xl font-display font-bold uppercase italic tracking-tighter leading-none">
                    {quickViewProduct.name}
                  </h2>
                  <p className="text-2xl font-bold tracking-tighter">${quickViewProduct.price.toFixed(2)}</p>
                </div>

                <div className="space-y-6">
                  {/* Size Selection */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Size: <span className="text-primary">{quickViewSize}</span></span>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((size: string) => (
                        <button
                          key={size}
                          className={`h-10 min-w-[2.5rem] border-2 px-3 text-[10px] font-bold uppercase tracking-widest transition-all
                            ${quickViewSize === size
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-primary/10 hover:border-primary/40'}`}
                          onClick={() => setQuickViewSize(size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Quantity:</span>
                    <div className="flex items-center border border-primary/20 w-max bg-muted/5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-none hover:bg-transparent"
                        onClick={() => setQuickViewQuantity(Math.max(1, quickViewQuantity - 1))}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-10 text-center text-xs font-bold font-display italic">{quickViewQuantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-none hover:bg-transparent"
                        onClick={() => setQuickViewQuantity(quickViewQuantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 pt-4">
                    <Button
                      className="h-14 rounded-none text-base font-bold uppercase tracking-[0.2em] italic"
                      onClick={() => handleAddToCart(quickViewProduct, quickViewQuantity, quickViewSize)}
                    >
                      <ShoppingBag className="mr-3 h-5 w-5" /> Add to Shopping Bag
                    </Button>
                    <Link to={`/product/${quickViewProduct.id}`} onClick={() => setQuickViewProduct(null)}>
                      <Button variant="ghost" className="w-full text-[10px] font-bold uppercase tracking-[0.2em] underline underline-offset-4">
                        View Full Details
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-8 border-t border-primary/5">
                  <div className="flex items-center space-x-2 text-[8px] font-bold uppercase tracking-widest opacity-60">
                    <Heart className="h-3 w-3" /> <span>Add to Wishlist</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[8px] font-bold uppercase tracking-widest opacity-60">
                    <Share2 className="h-3 w-3" /> <span>Share Item</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
