'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { DEMO_PRODUCTS, DEMO_CATEGORIES } from '@/lib/demo-data'
import ProductCard from '@/components/product/ProductCard'
import { Search, SlidersHorizontal, X } from 'lucide-react'

export default function ProductsClient() {
  const searchParams = useSearchParams()
  const filterParam = searchParams.get('filter')
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState('default')

  const filtered = useMemo(() => {
    let products = [...DEMO_PRODUCTS]
    if (filterParam === 'trending') products = products.filter(p => p.is_trending)
    else if (filterParam === 'new') products = products.filter(p => p.is_new_arrival)
    else if (filterParam === 'bestseller') products = products.filter(p => p.is_best_seller)
    else if (filterParam === 'featured') products = products.filter(p => p.is_featured)

    if (selectedCategory !== 'all') products = products.filter(p => p.category_id === selectedCategory)
    if (search) {
      const q = search.toLowerCase()
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.short_description.toLowerCase().includes(q))
    }

    if (sortBy === 'price-asc') products.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') products.sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating') products.sort((a, b) => b.rating - a.rating)

    return products
  }, [filterParam, selectedCategory, search, sortBy])

  const titleMap: Record<string, string> = {
    trending: 'Trending Products', new: 'New Arrivals', bestseller: 'Best Sellers', featured: 'Featured Products'
  }
  const pageTitle = filterParam ? titleMap[filterParam] || 'All Products' : 'All Products'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#1a2744] mb-1">{pageTitle}</h1>
        <p className="text-gray-400 text-sm">{filtered.length} products found</p>
      </div>

      {/* Filters bar */}
      <div className="flex flex-wrap gap-3 mb-8 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-full text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/10" />
          {search && <button onClick={() => setSearch('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"><X size={14} /></button>}
        </div>

        <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
          className="border border-gray-200 rounded-full px-4 py-2.5 text-sm outline-none focus:border-[#2563eb] bg-white">
          <option value="all">All Categories</option>
          {DEMO_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          className="border border-gray-200 rounded-full px-4 py-2.5 text-sm outline-none focus:border-[#2563eb] bg-white">
          <option value="default">Default Sorting</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Products grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}
        </div>
      ) : (
        <div className="text-center py-20">
          <SlidersHorizontal size={40} className="mx-auto text-gray-200 mb-4" />
          <h3 className="text-gray-400 font-medium">No products found</h3>
          <p className="text-gray-300 text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  )
}
