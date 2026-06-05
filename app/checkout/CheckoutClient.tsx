'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/hooks/useCart'
import { formatPrice, generateOrderNumber } from '@/utils'
import { Shield, Truck } from 'lucide-react'
import toast from 'react-hot-toast'

interface FormData {
  full_name: string
  phone: string
  email: string
  address: string
  city: string
  notes: string
}

export default function CheckoutClient() {
  const router = useRouter()
  const { items, getSubtotal, getDeliveryFee, getTotal, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<FormData>({ full_name: '', phone: '', email: '', address: '', city: '', notes: '' })
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.full_name.trim()) newErrors.full_name = 'Full name is required'
    if (!form.phone.trim() || !/^[0-9+\-\s]{10,}$/.test(form.phone)) newErrors.phone = 'Valid phone number is required'
    if (!form.address.trim()) newErrors.address = 'Address is required'
    if (!form.city.trim()) newErrors.city = 'City is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    if (items.length === 0) { toast.error('Your cart is empty'); return }
    setLoading(true)
    try {
      const orderNumber = generateOrderNumber()
      await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, items, total: getTotal(), orderNumber }) })
      clearCart()
      router.push(`/order-success?order=${orderNumber}&name=${encodeURIComponent(form.full_name)}`)
    } catch {
      toast.error('Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0 && !loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No items in cart</h2>
        <Link href="/products" className="btn-primary inline-block">Shop Now</Link>
      </div>
    )
  }

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 border rounded-xl text-sm outline-none transition-all ${errors[field] ? 'border-red-400 focus:border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/10'}`

  const cities = ['Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad', 'Other']

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-black text-[#1a2744] mb-8">Checkout</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <h2 className="font-bold text-[#1a2744] text-lg mb-5">Delivery Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input name="full_name" value={form.full_name} onChange={handleChange} placeholder="Muhammad Ahmed" className={inputClass('full_name')} />
                  {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number *</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="+92 370 2231695" className={inputClass('phone')} />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email (Optional)</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="ahmed@email.com" className={inputClass('email')} />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Address *</label>
                  <input name="address" value={form.address} onChange={handleChange} placeholder="House #, Street, Area" className={inputClass('address')} />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">City *</label>
                  <select name="city" value={form.city} onChange={handleChange} className={inputClass('city')}>
                    <option value="">Select City</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Order Notes (Optional)</label>
                  <input name="notes" value={form.notes} onChange={handleChange} placeholder="Any special instructions..." className={inputClass('notes')} />
                </div>
              </div>
            </div>

            {/* Payment method */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <h2 className="font-bold text-[#1a2744] text-lg mb-4">Payment Method</h2>
              <div className="flex items-center gap-4 p-4 bg-green-50 border-2 border-green-400 rounded-xl">
                <div className="w-5 h-5 rounded-full border-2 border-green-500 flex items-center justify-center shrink-0">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Cash On Delivery (COD)</p>
                  <p className="text-gray-500 text-xs">Pay when your order arrives at your door</p>
                </div>
                <span className="ml-auto text-green-600 font-bold text-sm">✓ Selected</span>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white border border-gray-100 rounded-2xl p-6 sticky top-24">
              <h2 className="font-bold text-[#1a2744] text-lg mb-5">Order Summary</h2>
              <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
                {items.map(item => {
                  const img = item.product.images?.find(i => i.is_thumbnail) || item.product.images?.[0]
                  return (
                    <div key={item.product.id} className="flex gap-3 items-start">
                      <div className="relative w-12 h-12 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                        {img && <Image src={img.url} alt={item.product.name} fill className="object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 shrink-0">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  )
                })}
              </div>
              <div className="space-y-2 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-sm text-gray-500"><span>Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Delivery</span>
                  <span className={getDeliveryFee() === 0 ? 'text-green-600 font-medium' : ''}>{getDeliveryFee() === 0 ? 'FREE' : formatPrice(getDeliveryFee())}</span>
                </div>
                <div className="flex justify-between font-bold text-[#1a2744] text-lg pt-2 border-t border-gray-100">
                  <span>Total</span><span>{formatPrice(getTotal())}</span>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="mt-5 w-full bg-[#1a2744] text-white py-4 rounded-full font-bold hover:bg-[#2563eb] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {loading ? (
                  <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Placing Order...</>
                ) : (
                  <><Shield size={18} /> Place Order — {formatPrice(getTotal())}</>
                )}
              </button>
              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-400">
                <div className="flex items-center gap-1"><Shield size={12} />Secure</div>
                <div className="flex items-center gap-1"><Truck size={12} />Fast Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
