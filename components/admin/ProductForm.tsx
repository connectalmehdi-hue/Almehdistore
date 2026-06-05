'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, X, ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import { DEMO_CATEGORIES } from '@/lib/demo-data'
import { slugify } from '@/utils'
import toast from 'react-hot-toast'
import { Product } from '@/types'

interface ProductFormProps {
  initialData?: Partial<Product>
  isEdit?: boolean
}

export default function ProductForm({ initialData, isEdit }: ProductFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: initialData?.name || '',
    slug: initialData?.slug || '',
    price: initialData?.price?.toString() || '',
    old_price: initialData?.old_price?.toString() || '',
    short_description: initialData?.short_description || '',
    long_description: initialData?.long_description || '',
    category_id: initialData?.category_id || '',
    in_stock: initialData?.in_stock ?? true,
    is_active: initialData?.is_active ?? true,
    is_featured: initialData?.is_featured ?? false,
    is_trending: initialData?.is_trending ?? false,
    is_new_arrival: initialData?.is_new_arrival ?? false,
    is_best_seller: initialData?.is_best_seller ?? false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setForm(p => ({ ...p, [name]: (e.target as HTMLInputElement).checked }))
    } else {
      setForm(p => ({ ...p, [name]: value }))
      if (name === 'name' && !isEdit) setForm(p => ({ ...p, slug: slugify(value) }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.price || !form.category_id) {
      toast.error('Please fill required fields')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000)) // Simulate API
    toast.success(isEdit ? 'Product updated!' : 'Product created!')
    router.push('/admin/products')
    setLoading(false)
  }

  const inputClass = 'w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/10 transition-all'
  const labelClass = 'block text-sm font-semibold text-gray-700 mb-1.5'

  const Toggle = ({ name, label }: { name: keyof typeof form; label: string }) => (
    <label className="flex items-center justify-between p-3.5 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className={`relative w-10 h-5.5 h-[22px] rounded-full transition-colors ${form[name] ? 'bg-[#1a2744]' : 'bg-gray-200'}`}
        onClick={() => setForm(p => ({ ...p, [name]: !p[name] as boolean }))}>
        <div className={`absolute top-0.5 w-[18px] h-[18px] bg-white rounded-full shadow transition-transform ${form[name] ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
      </div>
    </label>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-black text-[#1a2744]">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="text-gray-400 text-sm">Fill in the product details below</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main fields */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
              <h2 className="font-bold text-gray-900 text-base">Basic Information</h2>
              <div>
                <label className={labelClass}>Product Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Arctic Air Cooler Pro" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Slug (URL)</label>
                <input name="slug" value={form.slug} onChange={handleChange} placeholder="arctic-air-cooler-pro" className={inputClass} />
                <p className="text-xs text-gray-400 mt-1">Auto-generated from name. Used in the product URL.</p>
              </div>
              <div>
                <label className={labelClass}>Short Description *</label>
                <textarea name="short_description" value={form.short_description} onChange={handleChange} rows={3} required
                  placeholder="Brief product summary (shown on product card)" className={`${inputClass} resize-none`} />
              </div>
              <div>
                <label className={labelClass}>Long Description</label>
                <textarea name="long_description" value={form.long_description} onChange={handleChange} rows={8}
                  placeholder="Full product description with features, benefits, specifications..." className={`${inputClass} resize-none`} />
              </div>
            </div>

            {/* Image upload placeholder */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Product Images</h2>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-[#2563eb] transition-colors cursor-pointer">
                <Upload size={28} className="mx-auto text-gray-300 mb-3" />
                <p className="text-sm font-medium text-gray-600 mb-1">Click to upload or drag & drop</p>
                <p className="text-xs text-gray-400">PNG, JPG up to 5MB. First image will be thumbnail.</p>
                <p className="text-xs text-amber-500 mt-2">Connect Supabase Storage to enable image uploads.</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
              <h2 className="font-bold text-gray-900 text-base">Pricing</h2>
              <div>
                <label className={labelClass}>Sale Price (Rs.) *</label>
                <input name="price" type="number" value={form.price} onChange={handleChange} required placeholder="2299" min="0" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Original Price (Rs.)</label>
                <input name="old_price" type="number" value={form.old_price} onChange={handleChange} placeholder="4999" min="0" className={inputClass} />
                <p className="text-xs text-gray-400 mt-1">Set to show a discount badge</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="font-bold text-gray-900 text-base mb-4">Category</h2>
              <select name="category_id" value={form.category_id} onChange={handleChange} required className={inputClass}>
                <option value="">Select category...</option>
                {DEMO_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3">
              <h2 className="font-bold text-gray-900 text-base mb-1">Status & Tags</h2>
              <Toggle name="is_active" label="Active (visible on store)" />
              <Toggle name="in_stock" label="In Stock" />
              <Toggle name="is_featured" label="Featured" />
              <Toggle name="is_trending" label="Trending" />
              <Toggle name="is_new_arrival" label="New Arrival" />
              <Toggle name="is_best_seller" label="Best Seller" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-[#1a2744] text-white py-3.5 rounded-xl font-bold hover:bg-[#2563eb] transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</> : <><Save size={16} />{isEdit ? 'Update Product' : 'Create Product'}</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
