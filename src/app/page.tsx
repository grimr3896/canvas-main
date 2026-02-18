"use client"

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Reveal } from '@/components/ui/reveal';
import { PRODUCTS, formatPrice } from '@/lib/products';
import { useTransition } from '@/components/layout/TransitionProvider';

export default function HomePage() {
  const router = useRouter();
  const { startTransition } = useTransition();

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    startTransition(() => {
      router.push(href);
    });
  };

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-2">
        <div className="bg-cream pt-[140px] px-8 md:px-20 pb-20 flex flex-col justify-center">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-800 delay-300 fill-mode-both">
            <span className="text-[0.68rem] text-gold font-bold tracking-[0.32em] uppercase mb-8 block">
              Premium Art Surfaces Since 1998
            </span>
          </div>
          
          <h1 className="font-headline font-light leading-[1.06] text-[clamp(3.2rem,5.5vw,5.8rem)] text-charcoal mb-10 animate-in fade-in slide-in-from-bottom-8 duration-900 delay-500 fill-mode-both">
            The Surface <br />
            That Holds <br />
            <span className="italic text-gold">Your Vision.</span>
          </h1>

          <p className="text-muted-foreground text-sm max-w-[370px] leading-relaxed mb-12 animate-in fade-in slide-in-from-bottom-4 duration-900 delay-700 fill-mode-both">
            Meticulously crafted for those who demand the finest foundation. Belgian linens, museum-grade cottons, and artisan-stretched frames.
          </p>

          <div className="flex flex-wrap gap-6 animate-in fade-in slide-in-from-bottom-4 duration-900 delay-900 fill-mode-both">
            <Link 
              href="/shop" 
              onClick={(e) => handleNav(e, '/shop')}
              className="px-8 py-4 bg-charcoal text-cream text-xs uppercase tracking-widest font-bold hover:bg-gold transition-colors duration-300"
            >
              Shop Collection
            </Link>
            <Link 
              href="#process" 
              className="px-8 py-4 border border-charcoal text-charcoal text-xs uppercase tracking-widest font-bold hover:bg-charcoal hover:text-cream transition-all duration-300"
            >
              How We Make It &rarr;
            </Link>
          </div>
        </div>

        <div className="bg-charcoal relative overflow-hidden hidden md:flex items-center justify-center">
          <div className="absolute inset-0 opacity-25 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <filter id="noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
              </filter>
              <rect width="100" height="100" filter="url(#noise)" />
            </svg>
          </div>

          <div className="relative w-full h-full flex items-center justify-center">
            {/* Card 2 (Back) */}
            <div className="absolute w-[270px] h-[350px] bg-charcoal border border-white/10 overflow-hidden flex flex-col justify-end translate-x-12 translate-y-12 animate-floatB z-0">
               <Image 
                 src={PRODUCTS[1].imageUrl} 
                 alt="Cotton Fine" 
                 fill 
                 className="object-cover opacity-40"
                 data-ai-hint="cotton texture"
               />
               <div className="relative border-t border-white/20 pt-4 p-8 bg-charcoal/60 backdrop-blur-sm">
                 <p className="font-headline italic text-cream text-xl mb-1">Fine Cotton</p>
                 <p className="text-[10px] uppercase tracking-widest text-white/40">Studio Grade</p>
               </div>
            </div>

            {/* Card 1 (Front) */}
            <div className="relative w-[310px] h-[390px] bg-charcoal border-[1.5px] border-gold overflow-hidden flex flex-col justify-end animate-floatA z-10 shadow-2xl">
               <Image 
                 src={PRODUCTS[0].imageUrl} 
                 alt="Linen Pro" 
                 fill 
                 className="object-cover opacity-50"
                 data-ai-hint="linen fabric"
               />
               <div className="relative border-t border-gold/30 pt-4 p-10 bg-charcoal/70 backdrop-blur-md">
                 <p className="font-headline italic text-gold text-2xl mb-1">Linen Pro</p>
                 <p className="text-[11px] uppercase tracking-widest text-white/50">Heritage Series</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-gold py-3 overflow-hidden border-y border-gold/20">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-12 items-center px-6">
              {["Belgian Linen", "Cotton Duck", "Museum Quality", "Triple Primed", "Hand Stretched", "Custom Sizes"].map((text) => (
                <span key={text} className="text-[13px] uppercase tracking-[0.2em] font-bold text-charcoal">
                  {text} <span className="mx-4">&middot;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className="max-w-[1200px] mx-auto py-[110px] px-8 md:px-20 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-20">
        <div className="md:sticky md:top-[110px] h-fit">
          <Reveal>
            <span className="text-[0.68rem] text-gold font-bold tracking-[0.32em] uppercase mb-4 block">About Us</span>
            <h2 className="font-headline text-[2.7rem] font-light text-charcoal leading-tight">
              Art deserves a perfect foundation.
            </h2>
          </Reveal>
        </div>
        <div className="flex flex-col gap-10">
          <Reveal delay="rd1">
            <p className="text-muted-foreground leading-relaxed text-lg font-light">
              Founded in 1998, Canvas & Co. was born from a simple obsession: to provide artists with a surface as enduring as their vision. We believe that the chemistry between paint and canvas is where the masterpiece begins.
            </p>
          </Reveal>
          <Reveal delay="rd2">
            <p className="text-muted-foreground leading-relaxed text-lg font-light">
              Every roll of linen and cotton we source is inspected by hand. Every stretcher bar is kiln-dried to prevent warping. We don't just supply art materials; we provide the archival promise of longevity.
            </p>
          </Reveal>
          <Reveal delay="rd3" className="border-t pt-10 mt-10 grid grid-cols-3 gap-8">
            <div>
              <p className="font-headline text-3xl text-gold">25+</p>
              <p className="text-[0.68rem] uppercase tracking-widest text-muted-foreground mt-2">Years of craft</p>
            </div>
            <div>
              <p className="font-headline text-3xl text-gold">60k</p>
              <p className="text-[0.68rem] uppercase tracking-widest text-muted-foreground mt-2">Artists served</p>
            </div>
            <div>
              <p className="font-headline text-3xl text-gold">100%</p>
              <p className="text-[0.68rem] uppercase tracking-widest text-muted-foreground mt-2">Archival grade</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Products Preview */}
      <section className="bg-cream py-[110px]">
        <div className="max-w-[1200px] mx-auto px-8 md:px-20">
          <Reveal className="text-center mb-16">
            <h2 className="font-headline text-4xl font-light text-charcoal">Featured Collections</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 3).map((product, idx) => (
              <Reveal key={product.id} delay={idx === 1 ? 'rd1' : idx === 2 ? 'rd2' : undefined}>
                <Link 
                  href={`/product/${product.id}`}
                  onClick={(e) => handleNav(e, `/product/${product.id}`)}
                  className="group relative block aspect-[3/4] overflow-hidden bg-charcoal"
                >
                  <Image 
                    src={product.imageUrl} 
                    alt={product.name}
                    fill
                    className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                    data-ai-hint="canvas background"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-8 text-cream bg-gradient-to-t from-charcoal/80 to-transparent">
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">{product.category}</span>
                    <h3 className="font-headline text-2xl mb-2">{product.name}</h3>
                    <div className="h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:h-auto group-hover:opacity-100 group-hover:mt-2">
                       <p className="text-xs text-white/60 mb-4">{product.tagline}</p>
                       <span className="text-sm font-headline italic">From {formatPrice(product.price)}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="flex justify-center mt-16">
            <Reveal>
              <Link 
                href="/shop"
                onClick={(e) => handleNav(e, '/shop')}
                className="px-10 py-4 border border-charcoal text-xs uppercase tracking-widest font-bold hover:bg-charcoal hover:text-cream transition-all duration-300"
              >
                View Full Collection
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section id="process" className="py-[110px] max-w-[1200px] mx-auto px-8 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-20 items-end">
          <Reveal>
            <h2 className="font-headline text-4xl md:text-5xl font-light text-charcoal leading-tight">
              Made with <span className="italic text-gold">intention</span>,<br /> built to last.
            </h2>
          </Reveal>
          <Reveal delay="rd1">
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              Every step in our artisanal workflow is designed to ensure the longevity of your work. From the selection of raw materials to the final hand-tensioning of the surface.
            </p>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pt-12 border-t border-gold/20">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold via-gold/50 to-transparent hidden lg:block" />
          
          {[
            { step: '01', title: 'Source', desc: 'Raw Material Selection', sub: 'We source only the finest Belgian linen and museum-grade cotton duck.' },
            { step: '02', title: 'Prepare', desc: 'Sizing & Priming', sub: 'Traditional rabbit-skin sizing and acid-free archival titanium gesso application.' },
            { step: '03', title: 'Frame', desc: 'Kiln-Dried Stretchers', sub: 'Kiln-dried European pine with mortise-and-tenon joints to prevent warping.' },
            { step: '04', title: 'Stretch', desc: 'Hand-Tensioning', sub: 'Every canvas is hand-stretched and checked for perfect, uniform tension.' }
          ].map((item, idx) => (
            <Reveal key={item.step} delay={idx === 1 ? 'rd1' : idx === 2 ? 'rd2' : idx === 3 ? 'rd3' : undefined}>
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-gold absolute -top-[17px] left-0 hidden lg:block" />
                <span className="font-headline text-2xl text-gold italic mb-4 block">{item.step}.</span>
                <h3 className="text-xs uppercase tracking-widest font-bold text-charcoal mb-2">{item.title} — {item.desc}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{item.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-charcoal py-24 md:py-32 px-8 md:px-20 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.02] font-headline text-[28rem] pointer-events-none select-none">
          &ldquo;
        </div>
        <div className="max-w-[780px] mx-auto relative z-10">
          <Reveal>
            <blockquote className="font-headline text-2xl md:text-4xl text-cream italic leading-relaxed mb-10">
              "The surface quality of Canvas & Co. linens is unparalleled. It allows for a level of precision in glazing that I simply cannot find elsewhere. It is the only foundation I trust for my archival portraiture."
            </blockquote>
            <cite className="not-italic text-[10px] uppercase tracking-[0.3em] font-bold text-gold">
              &mdash; Mireille Fontaine, Paris &middot; Represented by Gagosian
            </cite>
          </Reveal>
        </div>
      </section>

      {/* CTA Band */}
      <section className="max-w-[1200px] mx-auto py-20 px-8 md:px-20 border-b border-charcoal/5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <Reveal>
            <h2 className="font-headline text-3xl text-charcoal">
              Ready to work on a surface you can <span className="italic text-gold">trust?</span>
            </h2>
          </Reveal>
          <div className="flex flex-wrap items-center gap-8">
            <Reveal delay="rd1">
              <Link 
                href="/shop" 
                onClick={(e) => handleNav(e, '/shop')}
                className="px-8 py-4 bg-charcoal text-cream text-xs uppercase tracking-widest font-bold hover:bg-gold transition-colors"
              >
                Browse Collection
              </Link>
            </Reveal>
            <Reveal delay="rd2">
              <Link href="#" className="text-xs uppercase tracking-widest font-bold text-charcoal hover:text-gold transition-colors flex items-center gap-2">
                Request a Sample Kit &rarr;
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 md:px-20 bg-warm-white">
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