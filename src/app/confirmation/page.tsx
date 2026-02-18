"use client"

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTransition } from '@/components/layout/TransitionProvider';

export default function ConfirmationPage() {
  const [orderId, setOrderId] = useState('#CC-00000');
  const router = useRouter();
  const { startTransition } = useTransition();

  useEffect(() => {
    const saved = localStorage.getItem('last_order_id');
    if (saved) setOrderId(saved);
  }, []);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    startTransition(() => {
      router.push(href);
    });
  };

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center p-8 pt-40 md:pt-20">
      <div className="max-w-[620px] w-full text-center bg-white p-12 md:p-20 shadow-xl animate-in zoom-in-95 duration-700">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-10 animate-in scale-0 duration-500 delay-300 fill-mode-both">
           <span className="text-3xl text-white">✓</span>
        </div>
        
        <span className="text-[0.68rem] text-gold font-bold tracking-[0.32em] uppercase mb-4 block">Order Confirmed</span>
        <h1 className="font-headline text-4xl md:text-5xl font-light text-charcoal leading-tight mb-6">
          Thank you for your <span className="italic text-gold">order.</span>
        </h1>
        
        <p className="text-sm text-muted-foreground leading-relaxed mb-12">
          Your order has been received and is currently being prepared by our artisan team. We will notify you as soon as your surfaces have been inspected and dispatched.
        </p>

        <div className="bg-warm-white p-10 mb-12 border border-charcoal/5">
           <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Order Number</p>
           <p className="font-headline text-4xl text-gold">{orderId}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
           <div>
             <p className="text-2xl mb-2">🛠️</p>
             <p className="text-[10px] uppercase tracking-widest font-bold mb-1">Preparing</p>
             <p className="text-[10px] text-muted-foreground leading-relaxed px-4">Surfaces inspected and packed by hand</p>
           </div>
           <div>
             <p className="text-2xl mb-2">📦</p>
             <p className="text-[10px] uppercase tracking-widest font-bold mb-1">Dispatched</p>
             <p className="text-[10px] text-muted-foreground leading-relaxed px-4">Tracking link sent on shipment</p>
           </div>
           <div>
             <p className="text-2xl mb-2">🖼️</p>
             <p className="text-[10px] uppercase tracking-widest font-bold mb-1">Delivered</p>
             <p className="text-[10px] text-muted-foreground leading-relaxed px-4">Arrive ready to paint</p>
           </div>
        </div>

        <div className="flex flex-col gap-4">
           <Link 
             href="/shop" 
             onClick={(e) => handleNav(e, '/shop')}
             className="w-full bg-charcoal text-cream text-[11px] uppercase tracking-widest font-bold py-5 hover:bg-gold transition-colors"
           >
             Continue Shopping
           </Link>
           <Link 
             href="/" 
             onClick={(e) => handleNav(e, '/')}
             className="w-full text-charcoal text-[11px] uppercase tracking-widest font-bold py-5 hover:bg-cream transition-colors"
           >
             Back to Home &rarr;
           </Link>
        </div>
      </div>
    </div>
  );
}
