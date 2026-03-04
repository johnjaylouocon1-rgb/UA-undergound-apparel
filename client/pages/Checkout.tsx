import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ChevronRight, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  User, 
  ArrowRight,
  ChevronLeft,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/Layout';
import { useCart } from '@/lib/cart-context';
import { toast } from 'sonner';

export default function Checkout() {
  const { items, subtotal, totalItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isLoading, setIsLoading] = useState(false);

  const shippingFee = subtotal > 200 ? 0 : 15.00;
  const total = subtotal + shippingFee;

  if (items.length === 0 && step !== 3) {
    return (
      <Layout>
        <div className="container py-24 text-center space-y-6">
          <h1 className="text-4xl font-display font-bold uppercase italic tracking-tighter">Your cart is empty</h1>
          <Link to="/shop">
            <Button className="h-14 px-12 rounded-none font-bold uppercase tracking-widest italic">
              Go To Shop
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate order placement
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
      clearCart();
      toast.success("ORDER CONFIRMED", {
        description: "Your order has been placed successfully. Check your email for details."
      });
    }, 2000);
  };

  return (
    <Layout>
      <div className="container py-12">
        {step !== 3 && (
          <div className="mb-12 flex flex-col items-center">
            <h1 className="text-5xl font-display font-bold uppercase italic tracking-tighter mb-8">Checkout</h1>
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold ${step >= 1 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'}`}>1</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Shipping</span>
              </div>
              <div className="h-px w-12 bg-muted-foreground/20" />
              <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold ${step >= 2 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'}`}>2</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Payment</span>
              </div>
              <div className="h-px w-12 bg-muted-foreground/20" />
              <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold ${step >= 3 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'}`}>3</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Confirm</span>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
              <div className="space-y-6">
                <h2 className="text-2xl font-display font-bold uppercase italic tracking-tighter border-b pb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="JOHN DOE" className="pl-10 rounded-none border-primary/20 bg-muted/10 h-12 uppercase text-xs tracking-widest font-medium" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="+1 234 567 890" className="pl-10 rounded-none border-primary/20 bg-muted/10 h-12 uppercase text-xs tracking-widest font-medium" />
                    </div>
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="STREET NAME, HOUSE NUMBER" className="pl-10 rounded-none border-primary/20 bg-muted/10 h-12 uppercase text-xs tracking-widest font-medium" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em]">City</label>
                    <Input placeholder="CITY" className="rounded-none border-primary/20 bg-muted/10 h-12 uppercase text-xs tracking-widest font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Zip Code</label>
                    <Input placeholder="12345" className="rounded-none border-primary/20 bg-muted/10 h-12 uppercase text-xs tracking-widest font-medium" />
                  </div>
                </div>
              </div>
              <Button onClick={() => setStep(2)} className="h-14 px-12 rounded-none font-bold uppercase tracking-widest italic">
                Continue to Payment <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            
            <OrderSummary items={items} subtotal={subtotal} shippingFee={shippingFee} total={total} />
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <h2 className="text-2xl font-display font-bold uppercase italic tracking-tighter">Payment Method</h2>
                  <Button variant="ghost" onClick={() => setStep(1)} className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <ChevronLeft className="mr-1 h-3 w-3" /> Back to Shipping
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <label 
                    className={`flex items-center justify-between p-6 border-2 cursor-pointer transition-all
                      ${paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-primary/10 hover:border-primary/30'}`}
                    onClick={() => setPaymentMethod('cod')}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-primary' : 'border-muted-foreground'}`}>
                        {paymentMethod === 'cod' && <div className="h-2 w-2 rounded-full bg-primary" />}
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest">Cash on Delivery</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest italic">Pay when you receive your drop.</p>
                      </div>
                    </div>
                    <Truck className="h-6 w-6 text-muted-foreground" />
                  </label>

                  <label 
                    className={`flex items-center justify-between p-6 border-2 cursor-pointer transition-all
                      ${paymentMethod === 'bank' ? 'border-primary bg-primary/5' : 'border-primary/10 hover:border-primary/30'}`}
                    onClick={() => setPaymentMethod('bank')}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'bank' ? 'border-primary' : 'border-muted-foreground'}`}>
                        {paymentMethod === 'bank' && <div className="h-2 w-2 rounded-full bg-primary" />}
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest">Bank Transfer</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest italic">Direct transfer to our underground account.</p>
                      </div>
                    </div>
                    <CreditCard className="h-6 w-6 text-muted-foreground" />
                  </label>
                </div>
              </div>
              
              <Button 
                onClick={handlePlaceOrder} 
                className="w-full h-16 rounded-none text-lg font-bold uppercase tracking-[0.2em] italic"
                disabled={isLoading}
              >
                {isLoading ? "PROCESSING..." : "PLACE ORDER"} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            
            <OrderSummary items={items} subtotal={subtotal} shippingFee={shippingFee} total={total} />
          </div>
        )}

        {step === 3 && (
          <div className="py-12 max-w-2xl mx-auto text-center space-y-8 animate-in zoom-in-95 duration-500">
            <div className="flex justify-center">
              <div className="h-24 w-24 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-12 w-12" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="text-6xl font-display font-bold uppercase italic tracking-tighter">ORDER CONFIRMED</h1>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground italic">Order #UA-8392-2024</p>
            </div>
            <div className="bg-muted/30 p-8 border border-primary/10 space-y-6 text-left">
              <h3 className="text-xl font-display font-bold uppercase italic tracking-tight border-b pb-4">Thank you for joining the underground.</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium italic leading-relaxed">
                Your order has been received and is being processed by our urban dispatch team. 
                You will receive a confirmation email shortly with your tracking details.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4 border-t border-primary/5">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-2">Estimated Delivery</h4>
                  <p className="text-sm font-bold tracking-tight">3-5 Business Days</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-2">Order Status</h4>
                  <p className="text-sm font-bold tracking-tight text-primary">Pending</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop">
                <Button variant="outline" className="h-14 px-12 rounded-none font-bold uppercase tracking-widest italic border-primary/20">
                  Back To Shop
                </Button>
              </Link>
              <Link to="/profile">
                <Button className="h-14 px-12 rounded-none font-bold uppercase tracking-widest italic">
                  View Order Status
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

function OrderSummary({ items, subtotal, shippingFee, total }: any) {
  return (
    <div className="space-y-6">
      <div className="bg-muted/30 p-8 border border-primary/10">
        <h2 className="mb-6 font-display text-2xl font-bold uppercase italic tracking-tighter">Your Order</h2>
        <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
          {items.map((item: any) => (
            <div key={item.id} className="flex items-center space-x-4">
              <div className="h-16 w-16 shrink-0 bg-muted overflow-hidden">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover grayscale" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-tight truncate">{item.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest italic">Qty: {item.quantity} | Size: {item.size}</p>
              </div>
              <p className="text-xs font-bold tracking-tighter">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="space-y-4 text-[10px] font-bold uppercase tracking-widest pt-6 border-t border-primary/10">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tracking-tighter text-sm">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span className="tracking-tighter text-sm">{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-primary/5">
            <span className="text-lg font-display italic">Total</span>
            <span className="text-xl font-display tracking-tighter italic">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-3 p-4 bg-primary/5 border border-primary/5">
        <ShieldCheck className="h-5 w-5 text-primary" />
        <p className="text-[10px] font-bold uppercase tracking-widest italic leading-tight">
          Safe & Secure Checkout
        </p>
      </div>
    </div>
  );
}
