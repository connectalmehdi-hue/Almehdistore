import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import ProductSection from '@/components/home/ProductSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import TrustBadges from '@/components/home/TrustBadges'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FAQSection from '@/components/home/FAQSection'
import { DEMO_PRODUCTS } from '@/lib/demo-data'

export const metadata: Metadata = {
  title: 'AL MEHDI STORE — Premium Products • Cash on Delivery Pakistan',
  description:
    'Shop premium gadgets & lifestyle products at AL MEHDI STORE. 100% genuine. Cash on Delivery all over Pakistan. Fast 2-4 day delivery. WhatsApp support.',
  keywords: [
    'al mehdi store',
    'buy gadgets pakistan',
    'online shopping cod pakistan',
    'premium products karachi',
    'cash on delivery pakistan',
    'portable fan pakistan',
    'air cooler pakistan',
    'lifestyle gadgets pakistan',
  ],
}

export default function HomePage() {
  const trending = DEMO_PRODUCTS.filter((p) => p.is_trending)
  const newArrivals = DEMO_PRODUCTS.filter((p) => p.is_new_arrival)
  const bestSellers = DEMO_PRODUCTS.filter((p) => p.is_best_seller)
  const featured = DEMO_PRODUCTS.filter((p) => p.is_featured)

  return (
    <>
      <HeroSection />
      <ProductSection title="Trending Now 🔥" products={trending} viewAllHref="/products?filter=trending" />
      <CategoryGrid />
      <TrustBadges />
      <ProductSection
        title="New Arrivals ✨"
        subtitle="Fresh drops you'll love"
        products={newArrivals}
        viewAllHref="/products?filter=new"
      />
      <ProductSection
        title="Best Sellers ⭐"
        subtitle="Most loved by our customers"
        products={bestSellers}
        viewAllHref="/products?filter=bestseller"
      />
      <ProductSection
        title="Featured Products"
        products={featured}
        viewAllHref="/products?filter=featured"
      />
      <TestimonialsSection />
      <FAQSection />
    </>
  )
}
