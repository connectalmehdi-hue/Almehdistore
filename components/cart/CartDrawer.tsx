'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/hooks/useCart'
import { formatPrice } from '@/utils'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getDeliveryFee, getTotal } = useCartStore()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={closeCart} />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[420px] bg-white shadow-2xl z-50 flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-[#1a2744]" />
                <h2 className="font-bold text-[#1a2744] text-lg">Your Cart</h2>
                <span className="bg-[#1a2744] text-white text-xs font-bold px-2 py-0.5 rounded-full">{items.length}</span>
              </div>
              <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 p-8 text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                    <ShoppingBag size={32} className="text-gray-300" />
                  </div>
                  <p className="text-gray-400 font-medium">Your cart is empty</p>
                  <button onClick={closeCart} className="btn-primary text-sm">Continue Shopping</button>
                </div>
              ) : (
                <div className="p-4 space-y-4">
                  {items.map(item => {
                    const img = item.product.images?.find(i => i.is_thumbnail) || item.product.images?.[0]
                    return (
                      <motion.div key={item.product.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                        className="flex gap-4 bg-gray-50 rounded-2xl p-3">
                        <div className="relative w-18 h-18 shrink-0 w-[72px] h-[72px] rounded-xl overflow-hidden bg-white">
                          {img && <Image src={img.url} alt={item.product.name} fill className="object-cover" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 mb-1">{item.product.name}</p>
                          <p className="text-[#2563eb] font-bold text-sm">{formatPrice(item.product.price)}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center border border-gray-200 bg-white rounded-full overflow-hidden">
                              <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5 hover:bg-gray-100 transition-colors">
                                <Minus size={12} />
                              </button>
                              <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5 hover:bg-gray-100 transition-colors">
                                <Plus size={12} />
                              </button>
                            </div>
                            <button onClick={() => removeItem(item.product.id)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-gray-900 text-sm">{formatPrice(item.product.price * item.quantity)}</p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-gray-100 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span><span className="font-medium">{formatPrice(getSubtotal())}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Delivery Fee</span>
                    <span className={`font-medium ${getDeliveryFee() === 0 ? 'text-green-600' : ''}`}>
                      {getDeliveryFee() === 0 ? 'FREE' : formatPrice(getDeliveryFee())}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-[#1a2744] pt-2 border-t border-gray-100">
                    <span>Total</span><span className="text-lg">{formatPrice(getTotal())}</span>
                  </div>
                </div>
                {getDeliveryFee() > 0 && (
                  <p className="text-xs text-gray-400 text-center">Add {formatPrice(3000 - getSubtotal())} more for FREE delivery</p>
                )}
                <Link href="/checkout" onClick={closeCart}
                  className="block w-full bg-[#1a2744] text-white text-center py-4 rounded-full font-bold hover:bg-[#2563eb] transition-colors flex items-center justify-center gap-2">
                  Proceed to Checkout <ArrowRight size={18} />
                </Link>
                <button onClick={closeCart} className="block w-full text-center text-sm text-gray-400 hover:text-gray-600 transition-colors">
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
