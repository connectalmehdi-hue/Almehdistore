import { notFound } from 'next/navigation'
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '@/lib/demo-data'
import ProductCard from '@/components/product/ProductCard'
import { use } from 'react'

interface PageProps { params: Promise<{ slug: string }> }

export default function CategoryPage({ params }: PageProps) {
  const { slug } = use(params)
  const category = DEMO_CATEGORIES.find(c => c.slug === slug)
  if (!category) notFound()
  const products = DEMO_PRODUCTS.filter(p => p.category_id === category.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#1a2744] mb-2">{category.name}</h1>
        {category.description && <p className="text-gray-400">{category.description}</p>}
        <div className="w-10 h-0.5 bg-[#2563eb] rounded mt-3" />
      </div>
      {products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <p>No products found in this category yet.</p>
        </div>
      )}
    </div>
  )
}
