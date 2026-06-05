'use client'

import { useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, MessageCircle, Star, Shield, Truck, RefreshCw, Package, ChevronDown, ChevronRight } from 'lucide-react'
import { DEMO_PRODUCTS, DEMO_REVIEWS } from '@/lib/demo-data'
import { formatPrice, calculateDiscount, getWhatsAppLink } from '@/utils'
import { useCartStore } from '@/hooks/useCart'
import StarRating from '@/components/ui/StarRating'
import ProductCard from '@/components/product/ProductCard'
import toast from 'react-hot-toast'
import { use } from 'react'

interface PageProps { params: Promise<{ slug: string }> }

export default function ProductDetailPage({ params }: PageProps) {
  const { slug } = use(params)
  const product = DEMO_PRODUCTS.find(p => p.slug === slug)
  if (!product) notFound()

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const { addItem } = useCartStore()
  const reviews = DEMO_REVIEWS.filter(r => r.product_id === product.id)
  const related = DEMO_PRODUCTS.filter(p => p.category_id === product.category_id && p.id !== product.id).slice(0, 4)
  const discount = product.old_price ? calculateDiscount(product.old_price, product.price) : null
  const images = product.images || []

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(product)
    toast.success(`${product.name} added to cart!`, { icon: '🛒' })
  }

  const waMessage = `Assalamualaikum! I want to order: ${product.name} (Qty: ${quantity}). Price: ${formatPrice(product.price * quantity)}. Please confirm availability.`

  const productFaqs = [
    { q: 'Is Cash on Delivery available?', a: 'Yes, COD is available across Pakistan.' },
    { q: 'What is the warranty?', a: '3 months manufacturer warranty on all products.' },
    { q: 'How long does delivery take?', a: 'Delivery in 2-4 working days across Pakistan.' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-[#2563eb]">Home</Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-[#2563eb]">Products</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4">
            <AnimatePresence mode="wait">
              <motion.div key={selectedImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
                {images[selectedImage] ? (
                  <Image src={images[selectedImage].url} alt={images[selectedImage].alt || product.name} fill className="object-cover" priority />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200" />
                )}
              </motion.div>
            </AnimatePresence>
            {discount && (
              <div className="absolute top-4 left-4 bg-red-500 text-white font-bold px-3 py-1.5 rounded-full text-sm">-{discount}% OFF</div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${i === selectedImage ? 'border-[#2563eb]' : 'border-gray-100 hover:border-gray-300'}`}>
                  <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          {product.category && (
            <Link href={`/categories/${product.category.slug}`} className="text-[#2563eb] text-sm font-medium mb-2 hover:underline">
              {product.category.name}
            </Link>
          )}
          <h1 className="text-2xl md:text-3xl font-black text-[#1a2744] leading-tight mb-4">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={product.rating} size={16} />
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.review_count} reviews)</span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${product.in_stock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
              {product.in_stock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-3xl font-black text-[#1a2744]">{formatPrice(product.price)}</span>
            {product.old_price && <span className="text-lg text-gray-400 line-through">{formatPrice(product.old_price)}</span>}
            {discount && <span className="text-sm font-bold text-red-500">Save {discount}%</span>}
          </div>

          <p className="text-gray-500 text-sm leading-relaxed mb-6">{product.short_description}</p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-semibold text-gray-700">Quantity:</span>
            <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-2 hover:bg-gray-100 transition-colors text-lg font-medium">−</button>
              <span className="px-4 py-2 font-semibold min-w-[40px] text-center text-sm">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-2 hover:bg-gray-100 transition-colors text-lg font-medium">+</button>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button onClick={handleAddToCart} disabled={!product.in_stock}
              className="flex-1 bg-[#1a2744] text-white py-3.5 px-6 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#2563eb] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            <a href={getWhatsAppLink(waMessage)} target="_blank" rel="noopener noreferrer"
              className="flex-1 bg-green-500 text-white py-3.5 px-6 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors">
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>
          </div>

          {/* Trust */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: <Shield size={15} />, text: 'Cash On Delivery' },
              { icon: <Truck size={15} />, text: '2-4 Days Delivery' },
              { icon: <RefreshCw size={15} />, text: '7 Days Return' },
              { icon: <Package size={15} />, text: '100% Quality Checked' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-2 text-gray-500 text-xs bg-gray-50 rounded-xl px-3 py-2">
                <span className="text-[#2563eb]">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Description & FAQ tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-[#1a2744] mb-4">Product Description</h2>
          <div className="prose prose-sm text-gray-500 max-w-none whitespace-pre-wrap leading-relaxed">
            {product.long_description || product.short_description}
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#1a2744] mb-4">Quick FAQ</h2>
          <div className="space-y-2">
            {productFaqs.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                <button className="w-full flex items-center justify-between p-4 text-left text-sm font-semibold text-gray-900"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }}><ChevronDown size={16} className="text-gray-400" /></motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.p initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} style={{ overflow: 'hidden' }}
                      className="px-4 pb-4 text-gray-500 text-sm">
                      {faq.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <div className="mb-16">
          <h2 className="text-xl font-bold text-[#1a2744] mb-6">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map(review => (
              <div key={review.id} className="bg-gray-50 rounded-2xl p-5">
                <StarRating rating={review.rating} />
                <p className="text-gray-600 text-sm mt-3 mb-4 leading-relaxed">&ldquo;{review.comment}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#e8f0fe] rounded-full flex items-center justify-center text-[#2563eb] font-bold text-xs">
                    {review.customer_name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{review.customer_name}</p>
                    <p className="text-xs text-gray-400">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-[#1a2744] mb-6">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      )}

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-2xl flex gap-3 lg:hidden z-30">
        <button onClick={handleAddToCart}
          className="flex-1 bg-[#1a2744] text-white py-3 px-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#2563eb] transition-colors">
          <ShoppingCart size={16} />
          Add to Cart — {formatPrice(product.price * quantity)}
        </button>
      </div>
    </div>
  )
}
