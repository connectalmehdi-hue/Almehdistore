'use client'

import Image from 'next/image'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Search, Edit, Trash2, Eye, EyeOff, Star, Package } from 'lucide-react'
import { DEMO_PRODUCTS } from '@/lib/demo-data'
import { formatPrice } from '@/utils'
import { Product } from '@/types'
import toast from 'react-hot-toast'

export default function AdminProductsPage() {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS)

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.name?.toLowerCase().includes(search.toLowerCase())
  )

  const toggleActive = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, is_active: !p.is_active } : p))
    toast.success('Product status updated')
  }

  const deleteProduct = (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    setProducts(prev => prev.filter(p => p.id !== id))
    toast.success('Product deleted')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1a2744]">Products</h1>
          <p className="text-gray-400 text-sm mt-1">{filtered.length} products total</p>
        </div>
        <Link href="/admin/products/new"
          className="bg-[#1a2744] text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#2563eb] transition-colors">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#2563eb]" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tags</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((product, i) => {
                const img = product.images?.[0]
                return (
                  <motion.tr key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                          {img && <Image src={img.url} alt={product.name} fill className="object-cover" sizes="120px" />}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 text-sm truncate max-w-[180px]">{product.name}</p>
                          <p className="text-gray-400 text-xs">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-gray-600">{product.category?.name || '—'}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{formatPrice(product.price)}</p>
                        {product.old_price && <p className="text-xs text-gray-400 line-through">{formatPrice(product.old_price)}</p>}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-amber-400 fill-amber-400" />
                        <span className="text-sm text-gray-600">{product.rating}</span>
                        <span className="text-xs text-gray-400">({product.review_count})</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1">
                        {product.is_trending && <span className="bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded font-medium">Trending</span>}
                        {product.is_new_arrival && <span className="bg-green-100 text-green-700 text-xs px-1.5 py-0.5 rounded font-medium">New</span>}
                        {product.is_best_seller && <span className="bg-orange-100 text-orange-700 text-xs px-1.5 py-0.5 rounded font-medium">Best Seller</span>}
                        {product.is_featured && <span className="bg-purple-100 text-purple-700 text-xs px-1.5 py-0.5 rounded font-medium">Featured</span>}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <button onClick={() => toggleActive(product.id)}
                        className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${product.is_active ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                        {product.is_active ? <><Eye size={12} /> Active</> : <><EyeOff size={12} /> Hidden</>}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 justify-end">
                        <Link href={`/products/${product.slug}`} target="_blank"
                          className="p-2 text-gray-400 hover:text-[#2563eb] hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye size={16} />
                        </Link>
                        <Link href={`/admin/products/${product.id}/edit`}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit">
                          <Edit size={16} />
                        </Link>
                        <button onClick={() => deleteProduct(product.id, product.name)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Package size={40} className="mx-auto mb-3 opacity-30" />
            <p>No products found</p>
          </div>
        )}
      </div>
    </div>
  )
}
