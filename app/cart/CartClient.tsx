'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react'
import { useCartStore } from '@/hooks/useCart'
import { formatPrice } from '@/utils'

export default function CartClient() {
  const { items, removeItem, updateQuantity, getSubtotal, getDeliveryFee, getTotal } = useCartStore()

  if (items.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <ShoppingBag size={40} className="text-gray-300" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
      <p className="text-gray-400 mb-8">Looks like you haven&apos;t added anything yet.</p>
      <Link href="/products" className="btn-primary inline-flex items-center gap-2">
        <ArrowLeft size={16} /> Start Shopping
      </Link>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-black text-[#1a2744] mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => {
            const img = item.product.images?.find(i => i.is_thumbnail) || item.product.images?.[0]
            return (
              <div key={item.product.id} className="flex gap-4 bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-shadow">
                <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-50">
                  {img && <Image src={img.url} alt={item.product.name} fill className="object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product.slug}`} className="font-semibold text-gray-900 hover:text-[#2563eb] transition-colors line-clamp-2 text-sm">
                    {item.product.name}
                  </Link>
                  <p className="text-[#2563eb] font-bold mt-1">{formatPrice(item.product.price)}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="px-3 py-1.5 hover:bg-gray-100 transition-colors text-sm">−</button>
                      <span className="px-4 font-semibold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="px-3 py-1.5 hover:bg-gray-100 transition-colors text-sm">+</button>
                    </div>
                    <button onClick={() => removeItem(item.product.id)} className="text-red-400 hover:text-red-600 transition-colors flex items-center gap-1 text-sm">
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-gray-900">{formatPrice(item.product.price * item.quantity)}</p>
                </div>
              </div>
            )
          })}

          <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#2563eb] transition-colors mt-4">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 sticky top-24">
            <h2 className="font-bold text-[#1a2744] text-lg mb-5">Order Summary</h2>
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm text-gray-500"><span>Subtotal</span><span className="font-medium">{formatPrice(getSubtotal())}</span></div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Delivery Fee</span>
                <span className={`font-medium ${getDeliveryFee() === 0 ? 'text-green-600' : ''}`}>{getDeliveryFee() === 0 ? 'FREE' : formatPrice(getDeliveryFee())}</span>
              </div>
              <div className="flex justify-between font-bold text-[#1a2744] pt-3 border-t border-gray-100 text-lg">
                <span>Total</span><span>{formatPrice(getTotal())}</span>
              </div>
            </div>
            {getDeliveryFee() > 0 && (
              <p className="text-xs text-gray-400 text-center mb-4">Add {formatPrice(3000 - getSubtotal())} more for FREE delivery</p>
            )}
            <Link href="/checkout" className="btn-primary w-full text-center flex items-center justify-center gap-2 py-4">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
              <span>🔒 Secure Cash on Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
