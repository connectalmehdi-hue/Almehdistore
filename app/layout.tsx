import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/layout/Navbar'
import AnnouncementBar from '@/components/layout/AnnouncementBar'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/cart/CartDrawer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import MetaPixel from '@/components/layout/MetaPixel'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://almehdistore.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AL MEHDI STORE — Premium Products • Trusted Quality',
    template: '%s | AL MEHDI STORE',
  },
  description:
    'AL MEHDI STORE — Pakistan\'s premium ecommerce store. Shop smart gadgets, lifestyle products & more. Cash on delivery all over Pakistan 🚚',
  keywords: [
    'al mehdi store',
    'online shopping pakistan',
    'premium gadgets pakistan',
    'cash on delivery pakistan',
    'buy gadgets pakistan',
    'lifestyle products pakistan',
    'almehdi',
    'karachi online store',
  ],
  authors: [{ name: 'AL MEHDI STORE' }],
  creator: 'AL MEHDI STORE',
  publisher: 'AL MEHDI STORE',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: siteUrl,
    siteName: 'AL MEHDI STORE',
    title: 'AL MEHDI STORE — Premium Products • Trusted Quality',
    description:
      'Shop premium gadgets and lifestyle products with Cash on Delivery all over Pakistan. Fast shipping • Trusted quality.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AL MEHDI STORE — Premium Products • Trusted Quality',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AL MEHDI STORE — Premium Products • Trusted Quality',
    description:
      'Shop premium gadgets and lifestyle products with Cash on Delivery all over Pakistan.',
    images: ['/og-image.png'],
  },
  alternates: { canonical: siteUrl },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#1a2744" />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Store',
              name: 'AL MEHDI STORE',
              description: 'Premium ecommerce store in Pakistan — Cash on Delivery available.',
              url: siteUrl,
              logo: `${siteUrl}/icon.png`,
              email: 'Connect.almehdi@gmail.com',
              telephone: '+923702231695',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Karachi',
                addressCountry: 'PK',
              },
              sameAs: [
                'https://www.facebook.com/profile.php?id=61590876890391',
                'https://www.instagram.com/almehdistore?igsh=ZWh1NWFjYjhldmo5',
              ],
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '10:00',
                closes: '22:00',
              },
              priceRange: 'Rs.',
              currenciesAccepted: 'PKR',
              paymentAccepted: 'Cash on Delivery',
              areaServed: 'Pakistan',
            }),
          }}
        />
      </head>
      <body>
        <MetaPixel />
        <AnnouncementBar />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartDrawer />
        <WhatsAppButton />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: { borderRadius: '12px', fontFamily: 'Inter, sans-serif' },
          }}
        />
      </body>
    </html>
  )
}
