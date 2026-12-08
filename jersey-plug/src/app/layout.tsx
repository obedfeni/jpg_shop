import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/lib/queryClient';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://retrogh.shop'),
  title: {
    default: 'Buy Football Jerseys in Ghana | RetroGH',
    template: '%s | RetroGH',
  },
  description:
    'Shop football jerseys in Ghana at RetroGH. Discover retro football shirts, modern club jerseys and national team kits. Browse online and ask about delivery across Ghana.',
  applicationName: 'RetroGH',
  keywords: [
    'football jerseys in Ghana',
    'buy football jerseys in Ghana',
    'retro football jerseys Ghana',
    'football shirts in Accra',
    'club jerseys Ghana',
    'national team jerseys Ghana',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Buy Football Jerseys in Ghana | RetroGH',
    description:
      'Explore retro football shirts, modern club jerseys and national team kits at RetroGH. Browse online from anywhere in Ghana.',
    url: 'https://retrogh.shop',
    siteName: 'RetroGH',
    locale: 'en_GH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy Football Jerseys in Ghana | RetroGH',
    description:
      'Explore retro football shirts, modern club jerseys and national team kits at RetroGH.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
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
