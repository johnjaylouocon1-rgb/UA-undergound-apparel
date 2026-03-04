import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  Minus, 
  Plus, 
  ShoppingBag, 
  Heart, 
  Share2, 
  Truck, 
  ShieldCheck, 
  RotateCcw,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/Layout';
import { useCart } from '@/lib/cart-context';
import { toast } from 'sonner';

// Mock data (should ideally come from an API)
const allProducts = [
  {
    id: '1',
    name: 'Cyberpunk Oversized Hoodie',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1200',
    category: 'Hoodies',
    description: 'Heavyweight oversized hoodie with futuristic reflective prints. Designed for the urban dweller who needs comfort and style. Features a spacious kangaroo pocket and adjustable drawstrings with metal tips.',
    stock: 12,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '2',
    name: 'Techwear Utility Joggers',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1200',
    category: 'Pants',
    description: 'Multi-pocket tactical joggers with water-resistant finish. Perfect for all-day urban exploration. Features reinforced stitching and adjustable ankle cuffs.',
    stock: 5,
    sizes: ['30', '32', '34', '36']
  },
  {
    id: '3',
    name: 'Neon Night Graphic Tee',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=1200',
    category: 'T-Shirts',
    description: 'Premium cotton tee with high-definition neon graphic print. Pre-shrunk for the perfect fit from the first wear.',
    stock: 24,
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: '4',
    name: 'Urban Explorer Bomber Jacket',
    price: 160.00,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1200',
    category: 'Jackets',
    description: 'Classic bomber silhouette with an underground twist. Lightweight insulation and wind-resistant outer shell. Features internal pockets for your essentials.',
    stock: 8,
    sizes: ['M', 'L', 'XL']
  },
  {
    id: '5',
    name: 'Midnight Black Beanie',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200',
    category: 'Accessories',
    description: 'Essential ribbed knit beanie for the colder nights. Features a subtle woven UA logo on the cuff. One size fits all.',
    stock: 45,
    sizes: ['One Size']
  }
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const foundProduct = allProducts.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      if (foundProduct.sizes.length > 0) {
        setSelectedSize(foundProduct.sizes[0]);
      }
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  if (!product) return null;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
      size: selectedSize
    });
    toast.success(`ADDED TO CART: ${product.name}`, {
      description: `Quantity: ${quantity} | Size: ${selectedSize}`,
      action: {
        label: "VIEW CART",
        onClick: () => navigate('/cart')
      }
    });
  };

  return (
    <Layout>
      <div className="container py-8 lg:py-12">
        {/* Breadcrumbs */}
        <div className="mb-8 flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Product Image Gallery Placeholder */}
          <div className="space-y-4">
            <div className="aspect-[4/5] overflow-hidden bg-muted group relative">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                  Limited Drop
                </span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-muted cursor-pointer hover:opacity-80 transition-opacity overflow-hidden border border-primary/5">
                  <img
                    src={product.image}
                    alt={`${product.name} view ${i}`}
                    className="h-full w-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">{product.category}</p>
              <h1 className="text-4xl lg:text-5xl font-display font-bold uppercase italic tracking-tighter leading-none">
                {product.name}
              </h1>
              <div className="flex items-center justify-between">
                <p className="text-3xl font-bold tracking-tighter">${product.price.toFixed(2)}</p>
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="icon" className="h-10 w-10 border border-primary/10 rounded-full hover:bg-muted/50">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-10 w-10 border border-primary/10 rounded-full hover:bg-muted/50">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-4 border-t">
              {/* Size Selection */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Select Size: <span className="text-primary">{selectedSize}</span></span>
                  <Button variant="link" className="h-auto p-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground underline">Size Guide</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size: string) => (
                    <button
                      key={size}
                      className={`h-12 min-w-[3rem] border-2 px-4 text-xs font-bold uppercase tracking-widest transition-all
                        ${selectedSize === size 
                          ? 'border-primary bg-primary text-primary-foreground' 
                          : 'border-primary/10 hover:border-primary/40'}`}
                      onClick={() => setSelectedSize(size)}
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
                    className="h-12 w-12 rounded-none hover:bg-transparent"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center text-sm font-bold uppercase tracking-widest font-display">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-12 w-12 rounded-none hover:bg-transparent"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="space-y-3">
                <Button 
                  className="w-full h-16 rounded-none text-lg font-bold uppercase tracking-[0.2em] italic transition-all active:scale-[0.98]"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="mr-3 h-6 w-6" /> Add to Shopping Bag
                </Button>
                <p className="text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground italic">
                  Available stock: <span className={product.stock < 5 ? 'text-destructive' : 'text-primary'}>{product.stock} units</span>
                </p>
              </div>
            </div>

            {/* Product Details Tabs */}
            <div className="pt-8 border-t">
              <div className="flex space-x-8 border-b border-primary/5 mb-6">
                {['description', 'shipping', 'returns'].map((tab) => (
                  <button
                    key={tab}
                    className={`pb-4 text-[10px] font-bold uppercase tracking-[0.3em] relative transition-all
                      ${activeTab === tab ? 'text-primary' : 'text-muted-foreground hover:text-primary/70'}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                    )}
                  </button>
                ))}
              </div>
              
              <div className="text-sm text-muted-foreground uppercase tracking-widest font-medium leading-relaxed italic">
                {activeTab === 'description' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <p>{product.description}</p>
                    <ul className="mt-4 space-y-2 list-none p-0">
                      <li>• 100% Premium Material</li>
                      <li>• Underground design aesthetics</li>
                      <li>• Reinforced stitching for durability</li>
                    </ul>
                  </div>
                )}
                {activeTab === 'shipping' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 flex items-start space-x-4">
                    <Truck className="h-6 w-6 text-primary shrink-0" />
                    <div>
                      <p>Worldwide shipping available. All orders are processed within 24-48 business hours.</p>
                      <p className="mt-2 text-primary">FREE SHIPPING ON ORDERS OVER $200.</p>
                    </div>
                  </div>
                )}
                {activeTab === 'returns' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 flex items-start space-x-4">
                    <RotateCcw className="h-6 w-6 text-primary shrink-0" />
                    <div>
                      <p>14-day return policy for all unworn and unwashed items. Must include original tags and packaging.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 py-6 border-y border-primary/5">
              <div className="flex items-center space-x-3 grayscale opacity-60">
                <ShieldCheck className="h-6 w-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest italic">Authentic Quality</span>
              </div>
              <div className="flex items-center space-x-3 grayscale opacity-60">
                <RotateCcw className="h-6 w-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest italic">Secure Payments</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Placeholder */}
        <section className="mt-24">
          <div className="mb-12 flex items-center justify-between">
            <h2 className="text-3xl font-display font-bold uppercase italic tracking-tighter">You Might Also Like</h2>
            <Link to="/shop" className="text-xs font-bold uppercase tracking-widest underline underline-offset-4">View All</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {allProducts.slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group space-y-4">
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-all duration-500 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1 text-center">
                  <h3 className="font-display text-lg font-bold uppercase italic tracking-tight">{p.name}</h3>
                  <p className="font-bold tracking-tighter">${p.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
