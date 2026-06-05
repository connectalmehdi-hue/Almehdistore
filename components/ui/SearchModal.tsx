'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { DEMO_PRODUCTS } from '@/lib/demo-data'
import { formatPrice } from '@/utils'
import { Product } from '@/types'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100)
    else setQuery('')
  }, [isOpen])

  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    const q = query.toLowerCase()
    setResults(DEMO_PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.short_description.toLowerCase().includes(q)).slice(0, 6))
  }, [query])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={onClose} />
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[600px] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden">
            <div className="flex items-center gap-3 p-4 border-b border-gray-100">
              <Search size={20} className="text-gray-400" />
              <input ref={inputRef} type="text" value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Search products..." className="flex-1 outline-none text-gray-900 placeholder:text-gray-400 text-base" />
              <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                <X size={18} />
              </button>
            </div>

            {results.length > 0 ? (
              <div className="max-h-96 overflow-y-auto">
                {results.map(product => {
                  const img = product.images?.[0]
                  return (
                    <Link key={product.id} href={`/products/${product.slug}`} onClick={onClose}
                      className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        {img && <Image src={img.url} alt={product.name} fill className="object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">{product.name}</p>
                        <p className="text-gray-400 text-xs truncate">{product.category?.name}</p>
                        <p className="text-[#2563eb] font-semibold text-sm mt-0.5">{formatPrice(product.price)}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            ) : query ? (
              <div className="p-8 text-center text-gray-400">
                <Search size={32} className="mx-auto mb-2 opacity-30" />
                <p>No products found for &ldquo;{query}&rdquo;</p>
              </div>
            ) : (
              <div className="p-6">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {['Air Cooler', 'Fan', 'Massager', 'Humidifier', 'Lamp'].map(term => (
                    <button key={term} onClick={() => setQuery(term)}
                      className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-[#e8f0fe] hover:text-[#2563eb] transition-colors">
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
