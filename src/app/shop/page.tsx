"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { Reveal } from '@/components/ui/reveal';
import { useCart } from '@/context/cart-context';
import { useTransition } from '@/components/layout/TransitionProvider';

export default function ShopPage() {
  const [filter, setFilter] = useState('All');
  const { addToCart } = useCart();
  const router = useRouter();
  const { startTransition } = useTransition();

  const filters = ['All', 'Stretched', 'By the Roll', 'Panels', 'Linen', 'Cotton'];

  const filteredProducts = PRODUCTS.filter(p => {
    if (filter === 'All') return true;
    return p.tags.includes(filter) || p.category.includes(filter);
  });

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    startTransition(() => {
      router.push(href);
    });
  };

  const handleAddToCart = (e: React.MouseEvent, product: typeof PRODUCTS[0]) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      size: '16x20"',
      priming: product.priming,
      category: product.category
    });

    const btn = e.currentTarget as HTMLButtonElement;
    const originalText = btn.innerText;
    btn.innerText = "Added";
    btn.style.backgroundColor = "var(--success)";
    btn.style.color = "white";

    setTimeout(() => {
      btn.innerText = originalText;
      btn.style.backgroundColor = "";
      btn.style.color = "";
    }, 1800);
  };

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero Banner */}
      <section className="bg-charcoal pt-[160px] px-8 md:px-20 pb-20 grid grid-cols-1 md:grid-cols-2 gap-10">
        <Reveal>
          <span className="text-[0.68rem] text-gold font-bold tracking-[0.32em] uppercase mb-4 block">The Collection</span>
          <h1 className="font-headline text-[4rem] font-light text-cream leading-tight">
            The <span className="italic">Collection</span>
          </h1>
        </Reveal>
        <div className="flex items-end">
          <Reveal delay="rd1">
            <p className="text-white/60 text-lg font-light max-w-md">
              A curated selection of the world's finest painting surfaces. From archival Belgian linens to robust Egyptian cottons.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-[68px] z-40 bg-cream border-b px-8 md:px-20 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mr-4">Filter:</span>
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 border ${
                filter === f ? 'bg-charcoal text-cream border-charcoal' : 'bg-transparent text-charcoal border-charcoal/10 hover:border-charcoal'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
          {filteredProducts.length} products
        </div>
      </div>

      {/* Product Grid */}
      <section className="px-8 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <Reveal key={product.id} delay={idx % 3 === 1 ? 'rd1' : idx % 3 === 2 ? 'rd2' : undefined}>
              <div className="group flex flex-col bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                <Link 
                  href={`/product/${product.id}`}
                  onClick={(e) => handleNav(e, `/product/${product.id}`)}
                  className="relative aspect-[4/3] bg-charcoal overflow-hidden"
                >
                  <Image 
                    src={product.imageUrl} 
                    alt={product.name}
                    fill
                    className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                    data-ai-hint="canvas texture"
                  />
                  <div className="absolute inset-[15px] border border-white/10 pointer-events-none" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="font-headline italic text-white/40 text-4xl transform -rotate-12">{product.name.split(' ')[0]}</p>
                  </div>
                  {product.badge && (
                    <span className={`absolute top-6 left-6 px-3 py-1 text-[8px] uppercase tracking-widest font-bold ${product.badge === 'Bestseller' ? 'bg-gold text-white' : 'bg-charcoal text-white'}`}>
                      {product.badge}
                    </span>
                  )}
                </Link>
                
                <div className="p-8">
                  <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2 block">{product.category}</span>
                  <Link 
                    href={`/product/${product.id}`}
                    onClick={(e) => handleNav(e, `/product/${product.id}`)}
                    className="font-headline text-2xl text-charcoal mb-4 block hover:text-gold transition-colors"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-muted-foreground mb-8 line-clamp-2 leading-relaxed">{product.description}</p>
                  
                  <div className="flex justify-between items-center border-t border-charcoal/5 pt-6">
                    <span className="font-headline text-xl text-charcoal">{formatPrice(product.price)}<span className="text-xs font-body text-muted-foreground">/{product.priceUnit}</span></span>
                    <button 
                      onClick={(e) => handleAddToCart(e, product)}
                      className="px-6 py-2 bg-charcoal text-cream text-[10px] uppercase tracking-widest font-bold hover:bg-gold transition-colors duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Same Footer as Home */}
      <footer className="border-t py-16 px-8 md:px-20 bg-warm-white">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <Link href="/" onClick={(e) => handleNav(e, '/')} className="text-2xl font-headline font-semibold text-charcoal">
            CANVAS <span className="text-gold">&</span> CO.
          </Link>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
            <Link href="#" className="hover:text-gold transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Shipping</Link>
            <Link href="#" className="hover:text-gold transition-colors">Returns</Link>
            <Link href="#" className="hover:text-gold transition-colors">Trade</Link>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
            &copy; 2024 CANVAS & CO. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}