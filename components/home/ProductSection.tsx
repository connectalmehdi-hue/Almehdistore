'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import ProductCard from '@/components/product/ProductCard'
import { Product } from '@/types'

interface ProductSectionProps {
  title: string
  subtitle?: string
  products: Product[]
  viewAllHref?: string
}

export default function ProductSection({ title, subtitle, products, viewAllHref = '/products' }: ProductSectionProps) {
  if (!products.length) return null
  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="text-gray-400 text-sm mt-1">{subtitle}</p>}
            <div className="w-10 h-0.5 bg-[#2563eb] rounded mt-3" />
          </div>
          <Link href={viewAllHref} className="flex items-center gap-1 text-sm font-semibold text-[#2563eb] hover:gap-2 transition-all group">
            View All <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
