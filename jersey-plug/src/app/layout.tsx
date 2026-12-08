import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/lib/queryClient';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const siteUrl = 'https://retrogh.shop';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Football Jerseys in Ghana | The Jersey Plug GH',
    template: '%s | The Jersey Plug GH',
  },
  description:
    'Shop retro and modern football jerseys in Ghana. Explore club jerseys, national team kits, NFL and basketball jerseys, with delivery across Ghana.',
  applicationName: 'The Jersey Plug GH',
  keywords: [
    'football jerseys Ghana',
    'jersey shop Ghana',
    'buy football jerseys Ghana',
    'retro football jerseys Ghana',
    'club jerseys Ghana',
    'national team jerseys Ghana',
    'football kits Ghana',
    'basketball jerseys Ghana',
    'NFL jerseys Ghana',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'The Jersey Plug GH',
    title: 'Football Jerseys in Ghana | The Jersey Plug GH',
    description:
      'Shop retro and modern football jerseys, club kits and national team jerseys. Delivery across Ghana.',
    locale: 'en_GH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Football Jerseys in Ghana | The Jersey Plug GH',
    description:
      'Shop retro and modern football jerseys, club kits and national team jerseys. Delivery across Ghana.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GH" className={inter.variable}>
      <body className="font-sans antialiased">
        <QueryProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: { borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontSize: '14px' },
              success: { iconTheme: { primary: '#10B981', secondary: '#fff' } },
              error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
