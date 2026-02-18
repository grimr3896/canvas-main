"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { useTransition } from './TransitionProvider';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();
  const { startTransition } = useTransition();

  const isDarkPage = pathname === '/shop' || pathname.startsWith('/product');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (pathname === href) return;
    startTransition(() => {
      router.push(href);
    });
  };

  const navClasses = `fixed top-0 left-0 w-full z-[500] transition-all duration-500 px-8 md:px-20 flex items-center justify-between ${
    scrolled 
      ? 'bg-cream/80 backdrop-blur-md py-4 shadow-sm border-b' 
      : isDarkPage 
        ? 'bg-charcoal/90 py-8' 
        : 'bg-transparent py-10'
  }`;

  const textClass = scrolled ? 'text-charcoal' : isDarkPage ? 'text-cream' : 'text-charcoal';

  return (
    <nav className={navClasses}>
      <Link 
        href="/" 
        onClick={(e) => handleNav(e, '/')}
        className={`text-2xl font-headline font-semibold tracking-tight ${textClass}`}
      >
        CANVAS <span className="text-gold">&</span> CO.
      </Link>

      <div className="hidden md:flex items-center gap-10">
        {['Collection', 'Process', 'About', 'Contact'].map((item) => (
          <Link
            key={item}
            href={item === 'Collection' ? '/shop' : '#'}
            onClick={(e) => item === 'Collection' ? handleNav(e, '/shop') : null}
            className={`relative group text-sm uppercase tracking-widest font-medium ${textClass}`}
          >
            {item}
            <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-gold transition-all duration-400 group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      <button 
        onClick={(e) => handleNav(e, '/cart')}
        className={`flex items-center gap-3 px-6 py-2 border border-gold hover:bg-gold hover:text-white transition-colors duration-300 rounded-sm ${textClass}`}
      >
        <span className="text-xs uppercase tracking-widest font-bold">Cart</span>
        {itemCount > 0 && (
          <span className="flex items-center justify-center bg-gold text-white text-[10px] w-5 h-5 rounded-full animate-in zoom-in duration-300">
            {itemCount}
          </span>
        )}
      </button>
    </nav>
  );
}
