"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { useTransition } from '@/components/layout/TransitionProvider';

export default function CheckoutPage() {
  const { cart, subtotal, itemCount, clearCart } = useCart();
  const router = useRouter();
  const { startTransition } = useTransition();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postal: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = () => {
    if (!formData.email || !formData.firstName || !formData.address) {
      alert("Please fill in required fields.");
      setStep(1);
      return;
    }
    
    startTransition(() => {
      const orderId = `CC-${Math.floor(10000 + Math.random() * 90000)}`;
      localStorage.setItem('last_order_id', orderId);
      clearCart();
      router.push('/confirmation');
    });
  };

  const shipping = step >= 2 ? 1200 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-white min-h-screen pt-40 md:pt-0">
      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] min-h-screen">
        {/* Left: Form */}
        <div className="p-12 md:p-24 bg-white flex flex-col justify-center">
          {/* Progress Bar */}
          <div className="flex items-center gap-12 mb-20 max-w-md">
             {[1, 2, 3].map(s => (
               <div key={s} className="flex items-center gap-4 group">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
                    step === s ? 'bg-charcoal text-white' : step > s ? 'bg-gold text-white' : 'bg-charcoal/10 text-charcoal/40'
                  }`}>
                    {s}
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold hidden md:block ${step >= s ? 'text-charcoal' : 'text-charcoal/20'}`}>
                    {s === 1 ? 'Information' : s === 2 ? 'Shipping' : 'Payment'}
                  </span>
               </div>
             ))}
          </div>

          {step === 1 && (
            <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h2 className="font-headline text-3xl mb-8">Contact Information</h2>
               <input 
                 name="email" value={formData.email} onChange={handleInput}
                 type="email" placeholder="Email Address" 
                 className="w-full bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs mb-10 focus:outline-none focus:border-gold" 
               />
               
               <h2 className="font-headline text-3xl mb-8">Shipping Address</h2>
               <div className="grid grid-cols-2 gap-6 mb-6">
                  <input name="firstName" value={formData.firstName} onChange={handleInput} placeholder="First Name" className="bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
                  <input name="lastName" value={formData.lastName} onChange={handleInput} placeholder="Last Name" className="bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
               </div>
               <input placeholder="Company (Optional)" className="w-full bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs mb-6 focus:outline-none focus:border-gold" />
               <input name="address" value={formData.address} onChange={handleInput} placeholder="Address" className="w-full bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs mb-6 focus:outline-none focus:border-gold" />
               <div className="grid grid-cols-2 gap-6 mb-12">
                  <input name="city" value={formData.city} onChange={handleInput} placeholder="City" className="bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
                  <input name="postal" value={formData.postal} onChange={handleInput} placeholder="Postal Code" className="bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
               </div>

               <button 
                 onClick={() => setStep(2)}
                 className="w-full bg-charcoal text-cream text-[11px] uppercase tracking-widest font-bold py-5 hover:bg-gold transition-all duration-300"
               >
                 Continue to Shipping &rarr;
               </button>
            </div>
          )}

          {step === 2 && (
            <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h2 className="font-headline text-3xl mb-8">Shipping Method</h2>
               <div className="space-y-4 mb-12">
                  {[
                    { id: 'std', name: 'Standard Shipping', time: '5-8 business days', price: 1200 },
                    { id: 'exp', name: 'Express Delivery', time: '2-3 business days', price: 2800 },
                    { id: 'ovn', name: 'Overnight', time: 'Next business day', price: 5400 }
                  ].map(opt => (
                    <div key={opt.id} className="p-6 border border-charcoal/10 hover:border-gold flex justify-between items-center group cursor-pointer">
                       <div className="flex items-center gap-4">
                          <div className="w-4 h-4 rounded-full border border-charcoal/20 group-hover:border-gold" />
                          <div>
                            <p className="text-[10px] uppercase tracking-widest font-bold">{opt.name}</p>
                            <p className="text-xs text-muted-foreground">{opt.time}</p>
                          </div>
                       </div>
                       <span className="text-xs font-bold">{formatPrice(opt.price)}</span>
                    </div>
                  ))}
               </div>

               <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-1 py-5 border border-charcoal text-[11px] uppercase tracking-widest font-bold hover:bg-cream transition-colors">Back</button>
                  <button onClick={() => setStep(3)} className="flex-[2] bg-charcoal text-cream text-[11px] uppercase tracking-widest font-bold py-5 hover:bg-gold transition-colors">Continue to Payment &rarr;</button>
               </div>
            </div>
          )}

          {step === 3 && (
            <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h2 className="font-headline text-3xl mb-8">Payment</h2>
               <div className="flex gap-4 mb-8">
                  <span className="text-2xl">💳</span>
                  <span className="text-2xl">🏦</span>
                  <span className="text-2xl">🅿️</span>
               </div>

               <div className="space-y-6 mb-12">
                  <input name="cardName" value={formData.cardName} onChange={handleInput} placeholder="Name on Card" className="w-full bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
                  <input name="cardNumber" value={formData.cardNumber} onChange={handleInput} placeholder="Card Number" className="w-full bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
                  <div className="grid grid-cols-2 gap-6">
                    <input name="expiry" value={formData.expiry} onChange={handleInput} placeholder="Expiry MM / YY" className="bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
                    <input name="cvv" value={formData.cvv} onChange={handleInput} placeholder="CVV" className="bg-cream/30 border border-charcoal/10 px-6 py-4 text-xs focus:outline-none focus:border-gold" />
                  </div>
               </div>

               <button 
                 onClick={handlePlaceOrder}
                 className="w-full bg-charcoal text-cream text-[11px] uppercase tracking-widest font-bold py-5 hover:bg-gold transition-all duration-300 mb-6"
               >
                 Place Order &mdash; {formatPrice(total)}
               </button>
               <button onClick={() => setStep(2)} className="w-full text-center text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-gold">Back to Shipping</button>
               
               <p className="text-[10px] text-muted-foreground text-center mt-12 leading-relaxed">
                 By placing your order, you agree to our terms of service and privacy policy. Your transaction is secured with 256-bit AES encryption.
               </p>
            </div>
          )}
        </div>

        {/* Right: Summary Sidebar */}
        <aside className="bg-warm-white p-12 md:p-24 border-l border-charcoal/5 flex flex-col justify-center">
          <h2 className="font-headline text-3xl text-charcoal mb-12">Your Order</h2>
          <div className="space-y-8 mb-16 max-h-[40vh] overflow-y-auto pr-4 scrollbar-thin">
             {cart.map(item => {
               const product = PRODUCTS.find(p => p.id === item.productId);
               return (
                 <div key={item.id} className="flex gap-6 items-center">
                    <div className="w-16 h-20 bg-charcoal border border-charcoal/10 flex-shrink-0 relative overflow-hidden">
                       {product && (
                         <Image 
                           src={product.imageUrl} 
                           alt={item.name} 
                           fill 
                           className="object-cover opacity-60"
                           data-ai-hint="canvas texture"
                         />
                       )}
                       <span className="absolute -top-2 -right-2 bg-gold text-white text-[8px] w-5 h-5 rounded-full flex items-center justify-center font-bold z-10">{item.qty}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-widest font-bold">{item.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">{item.size} &middot; {item.priming}</p>
                    </div>
                    <span className="text-xs font-bold">{formatPrice(item.price * item.qty)}</span>
                 </div>
               );
             })}
          </div>

          <div className="space-y-4 border-t border-charcoal/5 pt-10">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground uppercase tracking-widest">Subtotal</span>
              <span className="font-bold">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground uppercase tracking-widest">Shipping</span>
              <span className="font-bold">{formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground uppercase tracking-widest">Tax (8%)</span>
              <span className="font-bold">{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between items-end pt-6 border-t border-charcoal/5">
              <span className="text-xs uppercase tracking-widest font-bold">Grand Total</span>
              <span className="font-headline text-4xl text-gold">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="mt-16 flex items-start gap-4 p-6 border border-gold/20 bg-gold/5">
             <span className="text-xl">🔒</span>
             <p className="text-[10px] text-muted-foreground leading-relaxed">
               <span className="font-bold text-charcoal">Secure Checkout</span><br />
               Your personal and payment data is encrypted and handled according to international security standards.
             </p>
          </div>
        </aside>
      </div>
    </div>
  );
}