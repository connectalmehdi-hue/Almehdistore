'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart, Eye } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice, calculateDiscount } from '@/utils'
import { useCartStore } from '@/hooks/useCart'
import StarRating from '@/components/ui/StarRating'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCartStore()
  const thumbnail = product.images?.find(i => i.is_thumbnail) || product.images?.[0]
  const discount = product.old_price ? calculateDiscount(product.old_price, product.price) : null

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    toast.success(`${product.name} added to cart!`, { icon: '🛒' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/products/${product.slug}`}>
        {/* Image */}
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          {thumbnail ? (
            <Image
              src={thumbnail.url}
              alt={thumbnail.alt || product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-sm">No Image</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {discount && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">-{discount}%</span>
            )}
            {product.is_new_arrival && (
              <span className="bg-[#2563eb] text-white text-xs font-bold px-2 py-0.5 rounded-full">NEW</span>
            )}
          </div>

          {/* Quick actions */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-200" />
          <div className="absolute bottom-3 inset-x-3 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#1a2744] text-white text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#2563eb] transition-colors"
            >
              <ShoppingCart size={14} />
              Add to Cart
            </button>
            <Link href={`/products/${product.slug}`}
              className="bg-white text-gray-700 text-xs py-2 px-2.5 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm"
              onClick={e => e.stopPropagation()}>
              <Eye size={14} />
            </Link>
          </div>
        </div>

        {/* Info */}
        <div className="p-3.5">
          {product.category && (
            <p className="text-xs text-gray-400 font-medium mb-1">{product.category.name}</p>
          )}
          <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-2 line-clamp-2">{product.name}</h3>

          <div className="flex items-center gap-1.5 mb-3">
            <StarRating rating={product.rating} size={12} />
            <span className="text-xs text-gray-400">({product.review_count})</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-sm">{formatPrice(product.price)}</span>
            {product.old_price && (
              <span className="text-xs text-gray-400 line-through">{formatPrice(product.old_price)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
