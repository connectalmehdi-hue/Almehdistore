import type { Metadata } from 'next'
import { Suspense } from 'react'
import ProductsClient from './ProductsClient'

export const metadata: Metadata = {
  title: 'All Products — Shop Premium Gadgets',
  description:
    'Browse all premium gadgets and lifestyle products at AL MEHDI STORE. Cash on Delivery available. Fast delivery all over Pakistan.',
  keywords: ['buy gadgets pakistan', 'portable fan', 'air cooler', 'lifestyle products', 'cod pakistan'],
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-square bg-gray-200 rounded-2xl mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-200 rounded w-1/3" />
            </div>
          ))}
        </div>
      </div>
    }>
      <ProductsClient />
    </Suspense>
  )
}
