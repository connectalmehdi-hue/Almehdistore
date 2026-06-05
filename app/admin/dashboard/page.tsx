'use client'

import Image from 'next/image'

import { motion } from 'framer-motion'
import { Package, ShoppingBag, FolderOpen, TrendingUp, Eye, Star, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { DEMO_PRODUCTS, DEMO_CATEGORIES } from '@/lib/demo-data'
import { formatPrice } from '@/utils'

const statCards = [
  { label: 'Total Products', value: DEMO_PRODUCTS.length, icon: Package, color: 'bg-blue-50 text-blue-600', change: '+2 this week' },
  { label: 'Active Products', value: DEMO_PRODUCTS.filter(p => p.is_active).length, icon: Eye, color: 'bg-green-50 text-green-600', change: 'All active' },
  { label: 'Categories', value: DEMO_CATEGORIES.length, icon: FolderOpen, color: 'bg-purple-50 text-purple-600', change: '4 active' },
  { label: 'Total Orders', value: 0, icon: ShoppingBag, color: 'bg-orange-50 text-orange-600', change: 'Connect Supabase' },
]

const quickActions = [
  { label: 'Add Product', href: '/admin/products/new', icon: Package, color: 'bg-[#1a2744] text-white' },
  { label: 'Add Category', href: '/admin/categories', icon: FolderOpen, color: 'bg-blue-500 text-white' },
  { label: 'View Orders', href: '/admin/orders', icon: ShoppingBag, color: 'bg-green-500 text-white' },
  { label: 'Manage Banners', href: '/admin/banners', icon: TrendingUp, color: 'bg-purple-500 text-white' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1a2744]">Dashboard Overview</h1>
        <p className="text-gray-400 text-sm mt-1">Welcome to Al Mehdi Admin Panel</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon size={18} />
                </div>
                <ArrowUpRight size={16} className="text-gray-300" />
              </div>
              <p className="text-2xl font-black text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
              <p className="text-xs text-green-600 mt-1">{stat.change}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action, i) => {
            const Icon = action.icon
            return (
              <Link key={action.href} href={action.href}
                className={`${action.color} rounded-2xl p-5 flex flex-col items-center gap-3 text-center hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}>
                <Icon size={22} />
                <span className="text-sm font-semibold">{action.label}</span>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Products preview */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-50">
          <h2 className="font-bold text-gray-900">Recent Products</h2>
          <Link href="/admin/products" className="text-sm text-[#2563eb] font-medium hover:underline">View All</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {DEMO_PRODUCTS.slice(0, 5).map(product => {
            const img = product.images?.[0]
            return (
              <div key={product.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  {img && <Image src={img.url} alt={product.name} fill className="object-cover" sizes="120px" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">{product.name}</p>
                  <p className="text-gray-400 text-xs">{product.category?.name}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-sm text-gray-900">{formatPrice(product.price)}</p>
                  <div className="flex items-center gap-1 justify-end">
                    <Star size={10} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs text-gray-400">{product.rating}</span>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${product.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {product.is_active ? 'Active' : 'Hidden'}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Supabase setup notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
        <h3 className="font-bold text-amber-800 mb-1 flex items-center gap-2">⚠️ Connect Supabase for Full Functionality</h3>
        <p className="text-amber-700 text-sm">This admin panel currently shows demo data. To enable live product management, orders, and image uploads, connect your Supabase project in <code className="bg-amber-100 px-1.5 py-0.5 rounded text-xs">.env.local</code>.</p>
        <Link href="/admin/settings" className="inline-block mt-3 text-amber-800 font-semibold text-sm underline">Go to Settings →</Link>
      </div>
    </div>
  )
}
