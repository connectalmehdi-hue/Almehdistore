'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, FolderOpen, X, Save } from 'lucide-react'
import { DEMO_CATEGORIES } from '@/lib/demo-data'
import { Category } from '@/types'
import { slugify } from '@/utils'
import toast from 'react-hot-toast'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(DEMO_CATEGORIES)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', slug: '', description: '' })

  const resetForm = () => { setForm({ name: '', slug: '', description: '' }); setEditingId(null); setShowForm(false) }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name) { toast.error('Category name is required'); return }
    if (editingId) {
      setCategories(prev => prev.map(c => c.id === editingId ? { ...c, ...form, slug: form.slug || slugify(form.name) } : c))
      toast.success('Category updated!')
    } else {
      const newCat: Category = { id: `cat-${Date.now()}`, ...form, slug: form.slug || slugify(form.name), is_active: true, created_at: new Date().toISOString() }
      setCategories(prev => [...prev, newCat])
      toast.success('Category created!')
    }
    resetForm()
  }

  const startEdit = (cat: Category) => {
    setForm({ name: cat.name, slug: cat.slug, description: cat.description || '' })
    setEditingId(cat.id)
    setShowForm(true)
  }

  const deleteCategory = (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return
    setCategories(prev => prev.filter(c => c.id !== id))
    toast.success('Category deleted')
  }

  const inputClass = 'w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/10 transition-all'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1a2744]">Categories</h1>
          <p className="text-gray-400 text-sm mt-1">{categories.length} categories</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(true) }}
          className="bg-[#1a2744] text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#2563eb] transition-colors">
          <Plus size={16} /> Add Category
        </button>
      </div>

      {/* Form modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-[#1a2744] text-lg">{editingId ? 'Edit Category' : 'New Category'}</h2>
                <button onClick={resetForm} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category Name *</label>
                  <input value={form.name} onChange={e => { setForm(p => ({ ...p, name: e.target.value, slug: slugify(e.target.value) })) }}
                    required placeholder="e.g. Cooling Gadgets" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Slug</label>
                  <input value={form.slug} onChange={e => setForm(p => ({ ...p, slug: e.target.value }))} placeholder="cooling-gadgets" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                  <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                    rows={3} placeholder="Brief description..." className={`${inputClass} resize-none`} />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={resetForm} className="flex-1 border border-gray-200 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
                  <button type="submit" className="flex-1 bg-[#1a2744] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2563eb] transition-colors flex items-center justify-center gap-2">
                    <Save size={15} /> {editingId ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categories grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <motion.div key={cat.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-[#e8f0fe] rounded-xl flex items-center justify-center text-[#2563eb]">
                <FolderOpen size={18} />
              </div>
              <div className="flex gap-1">
                <button onClick={() => startEdit(cat)} className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                  <Edit size={15} />
                </button>
                <button onClick={() => deleteCategory(cat.id, cat.name)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">{cat.name}</h3>
            <p className="text-xs text-gray-400 mb-2">/{cat.slug}</p>
            {cat.description && <p className="text-sm text-gray-500 line-clamp-2">{cat.description}</p>}
            <span className="inline-block mt-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">Active</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
