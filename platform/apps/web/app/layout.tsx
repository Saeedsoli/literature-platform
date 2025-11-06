import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// --- Font Configuration ---
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '700'],
});

const merriweather = Merriweather({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-merriweather',
  weight: ['400', '700', '900'],
});

// --- Root Metadata ---
// This serves as the base metadata for the entire application.
// We will create the lib/metadata.ts file in a later step.
export const metadata: Metadata = {
  title: {
    default: 'اکوسیستم ادبیات',
    template: '%s | اکوسیستم ادبیات',
  },
  description: 'بستری مدرن برای خلق، اکتشاف و تعامل با دنیای روایت.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
};


// --- Root Layout Component ---
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="fa" 
      dir="rtl" 
      className={`${inter.variable} ${merriweather.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-slate-50">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}