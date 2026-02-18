"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { Reveal } from '@/components/ui/reveal';
import { useTransition } from '@/components/layout/TransitionProvider';

export default function CartPage() {
  const { cart, removeFromCart, updateQty, subtotal, itemCount } = useCart();
  const router = useRouter();
  const { startTransition } = useTransition();
  const [promo, setPromo] = useState('');

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    startTransition(() => {
      router.push(href);
    });
  };

  const handlePromo = () => {
    if (promo === 'ARTIST10') alert('10% discount applied!');
    else if (promo === 'STUDIO') alert('Free shipping applied!');
    else alert('Promotion code not recognized.');
  };

  return (
    <div className="bg-cream min-h-screen pt-40 pb-20 px-8 md:px-20">
      <div className="max-w-[1300px] mx-auto">
        <header className="mb-16">
          <h1 className="font-headline text-5xl font-light text-charcoal">
            Your <span className="italic text-gold">Cart</span>
          </h1>
          <p className="text-xs uppercase tracking-widest text-muted-foreground mt-4">{itemCount} items currently in your bag</p>
        </header>

        {cart.length === 0 ? (
          <div className="text-center py-40 border-[1.5px] border-dashed border-charcoal/20">
            <p className="font-headline italic text-2xl text-muted-foreground mb-8">Your cart is empty.</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-12">Discover our collection of premium art surfaces.</p>
            <Link 
              href="/shop" 
              onClick={(e) => handleNav(e, '/shop')}
              className="px-10 py-5 bg-charcoal text-cream text-[10px] uppercase tracking-widest font-bold hover:bg-gold transition-colors"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">
            {/* Items List */}
            <div>
              <div className="hidden md:grid grid-cols-[1fr_100px_150px_100px] gap-8 pb-6 border-b text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
                <span>Product</span>
                <span>Price</span>
                <span className="text-center">Qty</span>
                <span className="text-right">Total</span>
              </div>

              {cart.map(item => {
                const product = PRODUCTS.find(p => p.id === item.productId);
                return (
                  <div key={item.id} className="grid grid-cols-1 md:grid-cols-[1fr_100px_150px_100px] gap-8 py-10 border-b items-center">
                    <div className="flex gap-8">
                      <div className="w-[72px] h-[88px] border-[1.5px] border-charcoal/10 relative p-1 flex-shrink-0 bg-charcoal">
                         {product && (
                           <Image 
                             src={product.imageUrl} 
                             alt={item.name} 
                             fill 
                             className="object-cover opacity-60"
                             data-ai-hint="canvas swatch"
                           />
                         )}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1 block">{item.category}</span>
                        <h3 className="font-headline text-xl text-charcoal mb-1">{item.name}</h3>
                        <p className="text-xs text-muted-foreground mb-4">{item.size} &middot; {item.priming}</p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-[10px] uppercase tracking-widest font-bold text-destructive hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="text-sm font-bold text-charcoal">{formatPrice(item.price)}</div>

                    <div className="flex justify-center">
                      <div className="flex items-center border border-charcoal/10 h-10">
                        <button onClick={() => updateQty(item.id, -1)} className="px-3 hover:bg-cream transition-colors">-</button>
                        <span className="px-4 text-xs font-bold w-10 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="px-3 hover:bg-cream transition-colors">+</button>
                      </div>
                    </div>

                    <div className="text-sm font-bold text-charcoal text-right">
                      {formatPrice(item.price * item.qty)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <aside className="md:sticky md:top-40 h-fit">
               <div className="bg-warm-white p-10 shadow-sm">
                  <h2 className="font-headline text-2xl text-charcoal mb-8">Order Summary</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-bold">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="italic">Calculated at checkout</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Estimated Tax</span>
                      <span className="font-bold">KSh 0</span>
                    </div>
                  </div>

                  <div className="h-[1px] bg-charcoal/10 w-full mb-8" />

                  <div className="flex justify-between items-end mb-10">
                    <span className="text-xs uppercase tracking-widest font-bold">Estimated Total</span>
                    <span className="font-headline text-3xl text-gold">{formatPrice(subtotal)}</span>
                  </div>

                  <div className="flex gap-2 mb-10">
                    <input 
                      type="text" 
                      placeholder="Promo Code" 
                      value={promo}
                      onChange={(e) => setPromo(e.target.value)}
                      className="bg-white border border-charcoal/10 px-4 py-3 text-xs flex-1 uppercase tracking-widest focus:outline-none focus:border-gold"
                    />
                    <button 
                      onClick={handlePromo}
                      className="bg-charcoal text-cream text-[10px] uppercase tracking-widest font-bold px-6 py-3 hover:bg-gold transition-colors"
                    >
                      Apply
                    </button>
                  </div>

                  <button 
                    onClick={(e) => handleNav(e, '/checkout')}
                    className="w-full bg-charcoal text-cream text-[11px] uppercase tracking-widest font-bold py-5 hover:bg-gold transition-all duration-300 mb-6"
                  >
                    Proceed to Checkout
                  </button>

                  <button 
                    onClick={(e) => handleNav(e, '/shop')}
                    className="w-full text-center text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-gold transition-colors"
                  >
                    Continue Shopping
                  </button>

                  <div className="mt-12 space-y-4 pt-8 border-t border-charcoal/5">
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                       <span>🔒 Secure 256-bit SSL checkout</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                       <span>📦 Free shipping on orders over KSh 150,000</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                       <span>↩️ 30-day hassle-free returns</span>
                    </div>
                  </div>
               </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}