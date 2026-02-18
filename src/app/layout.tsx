import type {Metadata} from 'next';
import { Cormorant_Garamond, Lato } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { CustomCursor } from '@/components/ui/custom-cursor';
import { PageLoader } from '@/components/layout/PageLoader';
import { CartProvider } from '@/context/cart-context';
import { TransitionProvider } from '@/components/layout/TransitionProvider';
import { Toaster } from '@/components/ui/toaster';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-headline',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Canvas & Co. | The Surface That Holds Your Vision',
  description: 'Premium Art Surfaces Since 1998. Curated for serious artists.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${cormorant.variable} ${lato.variable}`}>
      <body className="font-body antialiased selection:bg-gold selection:text-white">
        <CartProvider>
          <TransitionProvider>
            <PageLoader />
            <CustomCursor />
            <Navbar />
            <main>{children}</main>
            <Toaster />
          </TransitionProvider>
        </CartProvider>
      </body>
    </html>
  );
}
