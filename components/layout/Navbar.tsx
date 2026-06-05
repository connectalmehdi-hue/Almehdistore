'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, ShoppingCart, MessageCircle, Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/hooks/useCart'
import { DEMO_CATEGORIES } from '@/lib/demo-data'
import { getWhatsAppLink } from '@/utils'
import SearchModal from '@/components/ui/SearchModal'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const { openCart, getItemCount } = useCartStore()
  const itemCount = getItemCount()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'New Arrivals', href: '/products?filter=new' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white transition-all duration-300 ${scrolled ? 'shadow-md' : 'border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <Image src="/logo.png" alt="AL MEHDI STORE" width={48} height={48} className="w-12 h-12 object-contain" priority />
              <span className="text-[#1a2744] font-bold text-lg tracking-tight hidden sm:block">AL MEHDI STORE</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.slice(0, 1).map(link => (
                <Link key={link.href} href={link.href} className="text-gray-700 hover:text-[#2563eb] font-medium text-sm transition-colors border-b-2 border-[#2563eb] pb-0.5">
                  {link.label}
                </Link>
              ))}
              <Link href="/products" className="text-gray-700 hover:text-[#2563eb] font-medium text-sm transition-colors">Products</Link>

              {/* Categories dropdown */}
              <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
                <button className="flex items-center gap-1 text-gray-700 hover:text-[#2563eb] font-medium text-sm transition-colors">
                  Categories <ChevronDown size={14} />
                </button>
                <AnimatePresence>
                  {catOpen && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      {DEMO_CATEGORIES.map(cat => (
                        <Link key={cat.id} href={`/categories/${cat.slug}`}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#e8f0fe] hover:text-[#2563eb] transition-colors">
                          {cat.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/products?filter=new" className="text-gray-700 hover:text-[#2563eb] font-medium text-sm transition-colors">New Arrivals</Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#2563eb] font-medium text-sm transition-colors">Contact</Link>
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-3">
              <button onClick={() => setSearchOpen(true)} className="p-2 text-gray-600 hover:text-[#2563eb] hover:bg-gray-100 rounded-full transition-colors">
                <Search size={20} />
              </button>

              <button onClick={openCart} className="relative p-2 text-gray-600 hover:text-[#2563eb] hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingCart size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#2563eb] text-white text-xs w-4.5 h-4.5 min-w-[1.1rem] rounded-full flex items-center justify-center font-bold text-[10px]">
                    {itemCount}
                  </span>
                )}
              </button>

              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer"
                className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-full transition-colors hidden sm:flex">
                <MessageCircle size={20} />
              </a>

              <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 shadow-2xl md:hidden overflow-y-auto">
              <div className="p-5">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2.5">
                    <Image src="/logo.png" alt="AL MEHDI STORE" width={48} height={48} className="w-12 h-12 object-contain" priority />
                    <span className="text-[#1a2744] font-bold text-lg">AL MEHDI STORE</span>
                  </div>
                  <button onClick={() => setMobileOpen(false)} className="p-1.5 hover:bg-gray-100 rounded-full">
                    <X size={20} />
                  </button>
                </div>

                <nav className="space-y-1">
                  {navLinks.map(link => (
                    <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-[#e8f0fe] hover:text-[#2563eb] font-medium transition-colors">
                      {link.label}
                    </Link>
                  ))}
                  <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mt-4">Categories</div>
                  {DEMO_CATEGORIES.map(cat => (
                    <Link key={cat.id} href={`/categories/${cat.slug}`} onClick={() => setMobileOpen(false)}
                      className="block px-4 py-2.5 rounded-xl text-gray-600 hover:bg-[#e8f0fe] hover:text-[#2563eb] text-sm transition-colors">
                      {cat.name}
                    </Link>
                  ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-green-500 text-white px-4 py-3 rounded-xl font-medium hover:bg-green-600 transition-colors">
                    <MessageCircle size={20} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
