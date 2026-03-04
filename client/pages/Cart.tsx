import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/Layout';
import { useCart } from '@/lib/cart-context';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const shippingFee = subtotal > 0 ? (subtotal > 200 ? 0 : 15.00) : 0;
  const total = subtotal + shippingFee;

  return (
    <Layout>
      <div className="container py-12">
        <h1 className="mb-12 text-5xl font-display font-bold uppercase italic tracking-tighter">Your Cart</h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="border-t border-b py-4 px-2 hidden md:grid md:grid-cols-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                <div className="col-span-2">Product</div>
                <div className="text-center">Quantity</div>
                <div className="text-right">Price</div>
              </div>
              
              <div className="divide-y border-b">
                {items.map((item) => (
                  <div key={item.id} className="grid grid-cols-1 md:grid-cols-4 gap-6 py-8 items-center">
                    <div className="md:col-span-2 flex items-center space-x-6">
                      <div className="h-24 w-24 shrink-0 overflow-hidden bg-muted">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover grayscale"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display text-xl font-bold tracking-tight uppercase italic">{item.name}</h3>
                        {item.size && (
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Size: {item.size}</p>
                        )}
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-auto p-0 text-[10px] font-bold uppercase tracking-widest text-destructive hover:bg-transparent"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="mr-1 h-3 w-3" /> Remove
                        </Button>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <div className="flex items-center border border-primary/20 bg-muted/10 h-10">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-none hover:bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-10 text-center text-xs font-bold uppercase tracking-widest">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-none hover:bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="text-right font-bold tracking-tighter text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex justify-between items-center">
                <Link to="/shop">
                  <Button variant="outline" className="rounded-none uppercase tracking-[0.2em] text-[10px] font-bold border-primary/20">
                    Continue Shopping
                  </Button>
                </Link>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground italic">
                  Total Items: {totalItems}
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-muted/30 p-8 border border-primary/10">
                <h2 className="mb-6 font-display text-2xl font-bold uppercase italic tracking-tighter">Order Summary</h2>
                <div className="space-y-4 text-xs font-bold uppercase tracking-widest">
                  <div className="flex justify-between border-b border-primary/10 pb-4">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="tracking-tighter text-base">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-b border-primary/10 pb-4">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="tracking-tighter text-base">
                      {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-lg">Total</span>
                    <span className="text-2xl font-display tracking-tighter italic">${total.toFixed(2)}</span>
                  </div>
                </div>
                
                <Link to="/checkout" className="block mt-8">
                  <Button className="w-full h-14 rounded-none text-base font-bold uppercase tracking-[0.2em] italic">
                    Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                
                <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-muted-foreground font-medium italic">
                  * FREE SHIPPING ON ORDERS OVER $200
                </p>
              </div>
              
              <div className="border border-dashed border-primary/30 p-6 flex items-start space-x-4">
                <ShoppingBag className="h-6 w-6 text-primary shrink-0" />
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest">The Underground Promise</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium italic leading-relaxed">
                    Quality materials. Sustainable practices. Limited editions. If you're not satisfied, we're not satisfied.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-24 text-center space-y-8 max-w-md mx-auto">
            <div className="mx-auto h-24 w-24 bg-muted rounded-full flex items-center justify-center">
              <ShoppingBag className="h-10 w-10 text-muted-foreground opacity-50" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-display font-bold uppercase italic tracking-tight">Your cart is empty</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium italic leading-relaxed px-8">
                Looks like you haven't added anything to your cart yet. Explore our latest underground drops.
              </p>
            </div>
            <Link to="/shop" className="block pt-4">
              <Button size="lg" className="h-14 px-12 rounded-none font-bold uppercase tracking-[0.2em] italic">
                Start Shopping
              </Button>
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
