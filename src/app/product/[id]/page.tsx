"use client"

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { useCart } from '@/context/cart-context';
import { Reveal } from '@/components/ui/reveal';
import { useTransition } from '@/components/layout/TransitionProvider';
import { artisticProjectIdeas } from '@/ai/flows/artistic-ideas-flow';
import { recommendProducts } from '@/ai/flows/recommendation-flow';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { startTransition } = useTransition();
  const { addToCart } = useCart();
  
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState('16x20"');
  const [selectedPriming, setSelectedPriming] = useState(product?.priming || 'Double Primed');
  const [qty, setQty] = useState(1);
  const [artIdeas, setArtIdeas] = useState<string[]>([]);
  const [recs, setRecs] = useState<{ productId: string; reason: string }[]>([]);

  const sizes = [
    { label: '8x10"', price: 950 },
    { label: '11x14"', price: 950 },
    { label: '16x20"', price: 950 },
    { label: '18x24"', price: 950 },
    { label: '24x30"', price: 950 },
    { label: '30x40"', price: 950 },
    { label: '36x48"', price: 950 },
    { label: 'Custom', price: 950 }
  ];

  const currentPrice = sizes.find(s => s.label === selectedSize)?.price || product?.price || 950;

  useEffect(() => {
    if (product) {
      // Clear results while loading new ones to prevent stale content
      setArtIdeas([]);
      setRecs([]);

      artisticProjectIdeas({
        productName: product.name,
        material: product.material,
        priming: selectedPriming,
        size: selectedSize,
        description: product.category
      }).then(res => setArtIdeas(res.ideas));

      recommendProducts({ currentProductId: product.id }).then(res => setRecs(res.recommendations));
    }
  }, [product?.id, selectedSize, selectedPriming]);

  if (!product) return <div className="p-40 text-center">Product not found.</div>;

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    startTransition(() => {
      router.push(href);
    });
  };

  const onAdd = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: currentPrice,
      qty,
      size: selectedSize,
      priming: selectedPriming,
      category: product.category
    });
    
    const btn = document.getElementById('add-to-cart-btn');
    if (btn) {
      btn.innerText = "Added to Cart";
      btn.classList.add('bg-success');
      setTimeout(() => {
        btn.innerText = "Add to Cart";
        btn.classList.remove('bg-success');
      }, 2000);
    }
  };

  return (
    <div className="bg-cream min-h-screen">
      <div className="flex flex-col md:flex-row">
        {/* Left Column: Image */}
        <div className="md:w-[55%] md:h-screen md:sticky md:top-0 bg-cream p-12 md:p-24 flex flex-col items-center justify-center">
          <div className="relative w-full aspect-[3/4] max-w-[500px] border-[1.5px] border-charcoal/10 shadow-2xl overflow-hidden group">
            <Image 
              src={product.imageUrl} 
              alt={product.name}
              fill
              priority
              className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              data-ai-hint="canvas texture"
            />
            <div className="absolute inset-[14px] border border-white/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 pointer-events-none">
              <p className="font-headline italic text-white/30 text-6xl mb-4">{product.name.split(' ')[0]}</p>
              <div className="w-12 h-[1px] bg-gold/50 mb-4" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">{product.category}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4 mt-12 w-full max-w-[500px]">
            {['Front', 'Side', 'Back', 'Detail'].map((label, idx) => (
              <div key={label} className={`aspect-square border flex items-center justify-center text-[8px] uppercase tracking-widest font-bold text-muted-foreground ${idx === 0 ? 'border-gold text-gold' : 'border-charcoal/10'}`}>
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Scrollable Content */}
        <div className="md:w-[45%] bg-white p-12 md:p-24 overflow-y-auto">
          <div className="mb-10 flex gap-4 text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
             <Link href="/shop" onClick={(e) => handleNav(e, '/shop')} className="hover:text-gold">Collection</Link>
             <span>/</span>
             <span>{product.category}</span>
          </div>

          <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-4 block">{product.category}</span>
          <h1 className="font-headline text-[3.5rem] font-light text-charcoal leading-none mb-4">{product.name}</h1>
          <p className="font-headline italic text-muted-foreground text-xl mb-6">{product.tagline}</p>
          
          <div className="flex items-center gap-6 mb-8">
            <div className="flex text-gold">
               {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <span className="text-xs text-muted-foreground">(148 reviews)</span>
          </div>

          <div className="mb-10">
            <p className="font-headline text-4xl text-charcoal mb-2">{formatPrice(currentPrice)}</p>
            <p className="text-xs text-muted-foreground">Price per panel. Size selection below.</p>
          </div>

          <div className="h-[1px] bg-charcoal/10 w-full mb-12" />

          {/* Size Selection */}
          <div className="mb-12">
            <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal mb-6 block">Select Size</label>
            <div className="grid grid-cols-4 gap-3">
               {sizes.map(s => (
                 <button
                   key={s.label}
                   onClick={() => setSelectedSize(s.label)}
                   className={`py-4 border text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
                     selectedSize === s.label ? 'bg-charcoal text-cream border-charcoal' : 'bg-white text-charcoal border-charcoal/10 hover:border-charcoal'
                   }`}
                 >
                   {s.label}
                 </button>
               ))}
            </div>
          </div>

          {/* Priming Options */}
          <div className="mb-12">
            <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal mb-6 block">Priming Option</label>
            <div className="flex flex-col gap-3">
               {[
                 { name: 'Triple Primed', desc: 'Most popular · Archival titanium gesso' },
                 { name: 'Double Primed', desc: 'More absorbent surface for oil/acrylic' },
                 { name: 'Single Primed', desc: 'For tonal ground work and raw aesthetics' },
                 { name: 'Unprimed', desc: 'Raw surface, sized with archival rabbit skin' }
               ].map(opt => (
                 <button
                   key={opt.name}
                   onClick={() => setSelectedPriming(opt.name)}
                   className={`p-6 border text-left transition-all duration-300 ${
                     selectedPriming === opt.name ? 'border-gold bg-gold/5' : 'border-charcoal/10 hover:border-charcoal'
                   }`}
                 >
                    <p className="text-[10px] uppercase tracking-widest font-bold mb-1">{opt.name}</p>
                    <p className="text-xs text-muted-foreground">{opt.desc}</p>
                 </button>
               ))}
            </div>
          </div>

          {/* Qty and Add */}
          <div className="flex gap-4 mb-16">
            <div className="flex items-center border border-charcoal/10">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-5 py-4 hover:bg-cream transition-colors">-</button>
              <span className="px-6 py-4 font-bold text-sm w-16 text-center">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-5 py-4 hover:bg-cream transition-colors">+</button>
            </div>
            <button 
              id="add-to-cart-btn"
              onClick={onAdd}
              className="flex-1 bg-charcoal text-cream text-[11px] uppercase tracking-widest font-bold hover:bg-gold transition-all duration-300"
            >
              Add to Cart
            </button>
          </div>

          {/* AI Ideas */}
          {artIdeas.length > 0 && (
            <div className="mb-16 bg-warm-white p-8">
              <h3 className="font-headline text-xl italic mb-6 text-gold">Artistic Potential</h3>
              <ul className="space-y-4">
                {artIdeas.map((idea, i) => (
                  <li key={i} className="text-sm text-charcoal/80 leading-relaxed pl-4 border-l border-gold/30">
                    {idea}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Spec Table */}
          <div className="mb-16">
            <h3 className="text-[10px] uppercase tracking-widest font-bold mb-8">Specifications</h3>
            <div className="divide-y divide-charcoal/5">
              {[
                { label: 'Material', val: product.material },
                { label: 'Thread Count', val: product.threadCount },
                { label: 'Priming', val: selectedPriming },
                { label: 'Frame', val: product.frame },
                { label: 'Bar Depth', val: product.depth },
                { label: 'Archival Rating', val: 'ISO 9706' }
              ].map(row => (
                <div key={row.label} className="py-4 flex justify-between text-xs">
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="font-bold text-charcoal">{row.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Badges Row */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 mb-16 pb-16 border-b border-charcoal/5">
             {['Acid-Free', 'pH Neutral', 'ISO 9706', 'Hand-Stretched', 'Museum Grade'].map(badge => (
               <span key={badge} className="text-[8px] uppercase tracking-[0.2em] font-bold text-muted-foreground border border-charcoal/10 px-3 py-1">
                 {badge}
               </span>
             ))}
          </div>

          {/* Recommended Products */}
          {recs.length > 0 && (
            <div className="pt-8">
              <h3 className="text-[10px] uppercase tracking-widest font-bold mb-8">Complementary Materials</h3>
              <div className="flex flex-col gap-6">
                {recs.map(rec => {
                  const p = PRODUCTS.find(prod => prod.prodId === rec.productId || prod.id === rec.productId);
                  if (!p) return null;
                  return (
                    <Link 
                      key={p.id}
                      href={`/product/${p.id}`}
                      onClick={(e) => handleNav(e, `/product/${p.id}`)}
                      className="flex gap-6 group"
                    >
                      <div className="w-20 h-24 flex-shrink-0 relative overflow-hidden bg-charcoal">
                        <Image 
                          src={p.imageUrl} 
                          alt={p.name}
                          fill
                          className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                          data-ai-hint="art supply"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold group-hover:text-gold transition-colors">{p.name}</p>
                        <p className="text-[11px] text-muted-foreground leading-relaxed mt-1">{rec.reason}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
