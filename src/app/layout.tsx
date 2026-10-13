import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { OrderProvider } from '@/context/OrderContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OrderDrawer } from '@/components/OrderDrawer';
import { Toast } from '@/components/Toast';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Jai Bhavani Bangles | Handcrafted Bangle Designs by Shruti',
  description:
    'Explore exquisite handcrafted bangles designed by Shruti. Featuring vibrant silk thread wrapping, sparkling kundan stones, and festive mirror detailing. Direct WhatsApp ordering & custom wrist sizing.',
  keywords: [
    'handmade bangles',
    'silk thread bangles',
    'kundan bangles',
    'Jai Bhavani Bangles',
    'Shruti bangle designs',
    'handcrafted bangles',
    'festive bangles',
    'WhatsApp bangle order',
  ],
  icons: {
    icon: '/images/logo.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-ivory-50 text-ivory-900 font-sans selection:bg-gold-300 selection:text-maroon-950">
        <OrderProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <OrderDrawer />
          <Toast />
        </OrderProvider>
      </body>
    </html>
  );
}
