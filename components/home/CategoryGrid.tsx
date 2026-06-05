'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { DEMO_CATEGORIES } from '@/lib/demo-data'

const categoryImages: Record<string, string> = {
  'cooling-gadgets': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
  'lifestyle-essentials': 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=300&h=200&fit=crop',
  'desk-setup': 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=200&fit=crop',
  'rechargeable-gadgets': 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=300&h=200&fit=crop',
}

export default function CategoryGrid() {
  return (
    <section className="py-14 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMO_CATEGORIES.map((cat, i) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Link href={`/categories/${cat.slug}`}
                className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={categoryImages[cat.slug] || cat.image_url || ''}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a2744]/80 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-base leading-tight">{cat.name}</h3>
                  <div className="flex items-center gap-1 text-white/80 text-xs mt-1 group-hover:gap-2 transition-all">
                    Shop Now <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
