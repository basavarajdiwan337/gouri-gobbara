import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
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
  metadataBase: new URL('https://gourigobbara.com'),
  title: 'ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) | 100% Natural Organic Manure • Dharwad',
  description:
    '100% ನೈಸರ್ಗಿಕ ಸಾವಯವ ಗೊಬ್ಬರ. ಕೃಷಿ ಸಂಶೋಧಕ ಗೌರಿಶಂಕರ ಕರೋಶಿ (ಧಾರವಾಡ) ಅವರ ಆವಿಷ್ಕಾರ. "ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ" ಮತ್ತು ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿ. Direct WhatsApp Ordering.',
  keywords: [
    'ಗೌರಿ ಗೊಬ್ಬರ',
    'Gouri Gobbara',
    'Gouri Garden',
    'organic manure Dharwad',
    'Gourishankar Karoshi',
    'natural fertilizer Karnataka',
    'ಸಾವಯವ ಗೊಬ್ಬರ',
    'ಕಡಿಮೆ ನೀರು ಅಧಿಕ ಇಳುವರಿ',
    'terrace garden compost',
    'bio fertilizer India',
  ],
  icons: {
    icon: '/images/gouri-gobbara-logo.png',
    apple: '/images/gouri-gobbara-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="kn"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-soil-50 text-soil-900 font-sans selection:bg-forest-100 selection:text-forest-900">
        <LanguageProvider>
          <OrderProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <OrderDrawer />
            <Toast />
          </OrderProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
